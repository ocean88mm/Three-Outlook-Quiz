// test_quiz.js — Puppeteer 全流程功能测试
const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const FILE = 'file:///C:/Users/Administrator/Desktop/index.HTML';

const TH = 20;
function bucket(v, hi, mid, lo){ return v >= TH ? hi : (v <= -TH ? lo : mid); }

async function runOne({ desktop = true, answerPicker, name, mode = 30 }){
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const errors = [];
  const consoleErrors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type()==='error') consoleErrors.push(m.text()); });

  if (!desktop){
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1');
  } else {
    await page.setViewport({ width: 1280, height: 900 });
  }

  await page.goto(FILE, { waitUntil: 'domcontentloaded' });

  // ==== 1. 欢迎页检查 ====
  const welcomeVisible = await page.$eval('#screen-welcome', el => getComputedStyle(el).display !== 'none');
  if (!welcomeVisible) throw new Error('欢迎页未显示');

  const hasCat = await page.$('.cat-svg');
  if (!hasCat) throw new Error('SVG 小猫丢失');

  // 选择题量模式
  if (mode === 60) {
    await page.evaluate(() => setMode(60));
  }

  const startBtn = await page.$('#screen-welcome button.btn.pink');
  if (!startBtn) throw new Error('开始按钮未找到');
  await startBtn.click();
  await new Promise(r => setTimeout(r, 200));

  // ==== 2. 答题页 ====
  const quizVisible = await page.$eval('#screen-quiz', el => getComputedStyle(el).display !== 'none');
  if (!quizVisible) throw new Error('答题页未显示');

  const nq = await page.evaluate(() => QUESTIONS.length);
  if (nq !== mode) throw new Error(`题目数不对，期望 ${mode}，实际 ${nq}`);

  // 先试：不选直接点下一题 → 应该弹 toast
  await page.click('#btn-next');
  await new Promise(r => setTimeout(r, 80));
  const toastMsg = await page.$eval('#toast', el => el.textContent);
  if (!toastMsg || !toastMsg.includes('先选一个')) throw new Error('未选时 toast 未弹出');

  // prev 按钮在第一题应该 disabled
  const prevDisabled1 = await page.$eval('#btn-prev', el => el.disabled);
  if (!prevDisabled1) throw new Error('第一题 上一题 按钮应为 disabled');

  // 依 answerPicker 选题
  for (let i = 0; i < nq; i++){
    const choice = answerPicker(i, await page.evaluate(idx => QUESTIONS[idx], i));
    const opts = await page.$$('.option');
    if (!opts[choice]) throw new Error(`第 ${i+1} 题没有选项 ${choice}`);
    await opts[choice].click();
    // 最后一题不会自动跳转，其他题自动推进 300ms
    if (i < nq - 1) await new Promise(r => setTimeout(r, 360));
    else await new Promise(r => setTimeout(r, 120));
  }

  // 测试 上一题 按钮
  await page.click('#btn-prev');
  await new Promise(r => setTimeout(r, 120));
  const curAfterPrev = await page.evaluate(() => cur);
  if (curAfterPrev !== nq - 2) throw new Error('上一题 按钮异常：' + curAfterPrev);
  // 再回到最后一题
  await page.click('#btn-next');
  await new Promise(r => setTimeout(r, 120));
  const btnNextText = await page.$eval('#btn-next', el => el.textContent.trim());
  if (!btnNextText.includes('查看结果')) throw new Error('最后一题按钮文案错误：' + btnNextText);

  // 点击查看结果
  await page.click('#btn-next');
  await new Promise(r => setTimeout(r, 300));

  // ==== 3. 结果页 ====
  const resultVisible = await page.$eval('#screen-result', el => getComputedStyle(el).display !== 'none');
  if (!resultVisible) throw new Error('结果页未显示');

  const code = await page.$$eval('.code-letter', els => els.map(e => e.textContent.trim()).join(''));
  const titleTxt = await page.$eval('.result-title', el => el.textContent.trim());
  const traits = await page.$$eval('.trait', els => els.map(e => e.textContent));
  if (traits.length === 0) throw new Error('关键词未渲染');

  // 维度条 14 条（3 主轴 + 6 细分 + 5 生活美学）
  const dims = await page.$$eval('.dim-marker', els => els.map(e => e.style.left));
  if (dims.length !== 14) throw new Error('维度条数量错：' + dims.length);

  // 重新测试 按钮（在结果页）
  await page.evaluate(() => {
    const btns = [...document.querySelectorAll('#screen-result .btn')];
    const restart = btns.find(b => b.textContent.includes('重新测试'));
    restart && restart.click();
  });
  await new Promise(r => setTimeout(r, 200));
  const backToQuiz = await page.$eval('#screen-quiz', el => getComputedStyle(el).display !== 'none');
  if (!backToQuiz) throw new Error('重新测试 未回到答题页');

  // 回到首页 按钮测试
  // 先把所有题都选第 2 选项，再到结果页
  const nqAgain = await page.evaluate(() => QUESTIONS.length);
  for (let i = 0; i < nqAgain; i++){
    const opts = await page.$$('.option');
    await opts[2].click();
    if (i < nqAgain - 1) await new Promise(r => setTimeout(r, 360));
    else await new Promise(r => setTimeout(r, 80));
  }
  await page.click('#btn-next');
  await new Promise(r => setTimeout(r, 200));
  // 回到首页 在结果页的 latte 按钮
  await page.evaluate(() => {
    const btns = [...document.querySelectorAll('#screen-result .btn')];
    const home = btns.find(b => b.textContent.includes('回到首页'));
    home && home.click();
  });
  await new Promise(r => setTimeout(r, 160));
  const backHome = await page.$eval('#screen-welcome', el => getComputedStyle(el).display !== 'none');
  if (!backHome) throw new Error('回到首页 按钮未生效');

  await browser.close();

  return { errors, consoleErrors, code, titleTxt, traits: traits.slice(0,3), dims, name };
}

(async () => {
  // 生成 5 组：4 个 30 题场景 + 1 个 60 题场景
  const cases = [
    { name: '30题-极端 R/P/I（全选 A）', desktop: true,  mode: 30, answerPicker: () => 0 },
    { name: '30题-极端 E/H/C（全选 E）', desktop: true,  mode: 30, answerPicker: () => 4 },
    { name: '30题-平衡（全选 C）',        desktop: true,  mode: 30, answerPicker: () => 2 },
    { name: '30题-移动端混合',           desktop: false, mode: 30, answerPicker: (i) => i % 5 },
    { name: '60题-精准模式·全选 A',      desktop: true,  mode: 60, answerPicker: () => 0 },
    { name: '60题-精准模式·混合',         desktop: false, mode: 60, answerPicker: (i) => i % 5 },
  ];

  let failed = 0;
  for (const c of cases){
    try{
      const r = await runOne(c);
      console.log(`\n--- ${c.name} ---`);
      console.log(`代码: ${r.code}`);
      console.log(`标题: ${r.titleTxt}`);
      console.log(`关键词 sample: ${r.traits.join(',')}`);
      console.log(`维度游标: ${r.dims.join(', ')}`);
      if (r.errors.length) { failed++; console.log('❌ JS 错误:', r.errors); }
      if (r.consoleErrors.length) { failed++; console.log('❌ Console 错误:', r.consoleErrors); }
      if (r.errors.length === 0 && r.consoleErrors.length === 0) console.log('✅ 无错误');
    } catch (e) {
      failed++;
      console.log(`\n--- ${c.name} ---`);
      console.log('❌ 测试失败:', e.message);
    }
  }
  console.log(`\n总结: ${cases.length - failed} / ${cases.length} 通过`);
  process.exit(failed === 0 ? 0 : 1);
})();
