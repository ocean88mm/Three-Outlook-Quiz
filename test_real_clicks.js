// test_real_clicks.js — 真实点击测试，模拟手指点击流
const puppeteer = require('puppeteer');
const FILE = 'file:///C:/Users/Administrator/Desktop/index.HTML';

async function runReal({ desktop, name }){
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e)));
  page.on('console', m => { if(m.type()==='error') errs.push('[console]'+m.text()); });
  if (desktop) await page.setViewport({width:1280,height:900});
  else { await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true,deviceScaleFactor:3});
         await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1');
  }
  await page.goto(FILE, {waitUntil:'domcontentloaded'});

  // 找元素中心坐标并点击（真实 Mouse.click）
  async function clickByText(selector, text){
    // 先滚动到可视区
    await page.evaluate((sel, t) => {
      const all = [...document.querySelectorAll(sel)];
      const el = all.find(e => e.textContent.trim().includes(t));
      if (el) el.scrollIntoView({block:'center', inline:'center'});
    }, selector, text);
    await new Promise(r=>setTimeout(r,80));
    const box = await page.evaluate((sel, t) => {
      const all = [...document.querySelectorAll(sel)];
      const el = all.find(e => e.textContent.trim().includes(t));
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {x: r.x + r.width/2, y: r.y + r.height/2, visible: r.width>0 && r.height>0,
              inVp: r.top>=0 && r.bottom<=window.innerHeight};
    }, selector, text);
    if (!box) throw new Error('找不到文本为「'+text+'」的 '+selector);
    if (!box.visible) throw new Error('元素不可见: '+text);
    if (!box.inVp) throw new Error('元素不在视口内: '+text+' y='+box.y);
    await page.mouse.click(box.x, box.y);
  }

  async function tapNthOption(n){
    await page.evaluate((n) => {
      const opts = [...document.querySelectorAll('.option')];
      if (opts[n]) opts[n].scrollIntoView({block:'center'});
    }, n);
    await new Promise(r=>setTimeout(r,60));
    const box = await page.evaluate((n) => {
      const opts = [...document.querySelectorAll('.option')];
      if (!opts[n]) return null;
      const r = opts[n].getBoundingClientRect();
      return {x: r.x + r.width/2, y: r.y + r.height/2};
    }, n);
    if (!box) throw new Error('选项 '+n+' 不存在');
    await page.mouse.click(box.x, box.y);
  }

  // 开始测试（真实点击）
  await clickByText('button', '开始测试');
  await new Promise(r=>setTimeout(r,200));
  const inQuiz = await page.$eval('#screen-quiz', el => getComputedStyle(el).display!=='none');
  if (!inQuiz) throw new Error('未进入答题页');

  // 全部真实点击选项
  const nq = await page.evaluate(()=>QUESTIONS.length);
  for (let i=0;i<nq;i++){
    await tapNthOption(i%5);
    if (i<nq-1) await new Promise(r=>setTimeout(r,360));
    else await new Promise(r=>setTimeout(r,80));
  }
  // 点查看结果
  await clickByText('#btn-next', '查看结果');
  await new Promise(r=>setTimeout(r,200));
  const inRes = await page.$eval('#screen-result', el => getComputedStyle(el).display!=='none');
  if (!inRes) throw new Error('未进入结果页');

  const resultCode = await page.$$eval('.code-letter', els => els.map(e => e.textContent.trim()).join(''));
  const resultTitle = await page.$eval('.result-title', el => el.textContent.trim());

  // 真实点击 回到首页
  await clickByText('#screen-result .btn', '回到首页');
  await new Promise(r=>setTimeout(r,200));
  const inWel = await page.$eval('#screen-welcome', el => getComputedStyle(el).display!=='none');
  if (!inWel) throw new Error('回到首页 失败');

  await browser.close();
  return { errs, resultCode, resultTitle };
}

(async ()=>{
  for (const c of [{name:'桌面 真实点击',desktop:true},{name:'iPhone 真实点击',desktop:false}]){
    try{
      const r = await runReal(c);
      console.log(`\n--- ${c.name} ---`);
      console.log('结果代码:', r.resultCode);
      console.log('结果标题:', r.resultTitle);
      console.log(r.errs.length? ('❌ 错误: '+r.errs.join(' | ')) : '✅ 全通过 无错误');
    }catch(e){
      console.log(`\n--- ${c.name} ---`);
      console.log('❌ 失败:', e.message);
    }
  }
})();
