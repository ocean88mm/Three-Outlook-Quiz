# 🐱 Three-Outlook Quiz · 喵喵三观测评

> A cute, single-file 27-personality quiz that tests your **三观（World View / Life View / Value View）** with 14 fine-grained dimensions.

[![preview](https://img.shields.io/badge/preview-open_index.html-FFB6A3?style=for-the-badge)](./index.html)
[![types](https://img.shields.io/badge/27-personality_types-D49A6A?style=for-the-badge)]()
[![dims](https://img.shields.io/badge/14-dimensions-B6D3A3?style=for-the-badge)]()
[![mode](https://img.shields.io/badge/30%2F60-question_modes-FFE2BA?style=for-the-badge)]()

---

## ✨ 特性

- 🎨 **奶油咖啡可爱风** — 新粗野主义 (Neobrutalism) + 手绘 SVG 小猫，奶白 / 焦糖 / 抹茶 / 樱桃红配色
- 🧩 **27 种人格类型** — 三轴三档（理性/平衡/感性 × 务实/中和/浪漫 × 个人/居中/集体），每种有专属名称、关键词、一句话建议
- 📊 **14 条精细维度** — 思维方式、生活态度、关系取向、决策风格、能量倾向、共情程度、社交电量、风险偏好、成长动机、金钱观、信念色彩、时间观、美学敏感、自由度
- 🎯 **30 / 60 题双模式** — 5 分钟快测 or 10 分钟精准模式，胶囊切换，默认 30 题
- 📱 **电脑 + 手机一份代码** — 单文件零依赖，iPhone Safari 友好（touch-action / 安全区适配 / 大型可点区）
- 🔠 **超大类型代码** — 三字母组合卡片化（如 RPI、BMN），Georgia 衬线粗体 + 三色渐变 + 弹跳入场动画

## 🚀 使用

**最简方式**：克隆或下载本仓库后，**直接双击 `index.html`** 即可，任何浏览器都能跑。

```bash
git clone https://github.com/ocean88mm/Three-Outlook-Quiz.git
cd Three-Outlook-Quiz
# Windows
start index.html
# macOS
open index.html
```

**在线试玩**（启用 Pages 后可访问）：
https://ocean88mm.github.io/Three-Outlook-Quiz/

发到手机：把 `index.html` 通过微信/QQ/邮件传到手机，用浏览器或文件 App 打开即可。

## 🧠 评分原理

每道题 5 选项 → 映射成 +2 / +1 / 0 / −1 / −2 五档分值。

三大主轴各按对应题目累加 → 归一化到 −100 ~ +100：

| 归一化分 | 取值 |
|---|---|
| ≥ +20 | 偏左端字母（**R / P / I**） |
| −20 ~ +20 | 中间档（**B / M / N**） |
| ≤ −20 | 偏右端字母（**E / H / C**） |

3 个字母拼成三字代码（共 3 × 3 × 3 = **27 种**）。

14 条衍生维度按题号子集（每题携带方向 ±1）独立计算，互不影响。

## 🗂️ 目录

```
.
├── index.html             # 单文件应用（开箱即用）
├── build_quiz.js          # 生成 index.html 的源脚本
├── test_quiz.js           # Puppeteer 自动化回归测试
├── test_real_clicks.js    # Puppeteer 真实鼠标点击测试
├── README.md
├── LICENSE
└── .gitignore
```

## 🛠️ 二次开发

想改题目、新增维度、调整人格名？

```bash
# 安装 puppeteer (仅测试用)
npm install puppeteer

# 改 build_quiz.js 后重新生成 index.html
node build_quiz.js

# 跑回归测试
node test_quiz.js
node test_real_clicks.js
```

## 🧪 测试覆盖

- 自动化场景 6 个（30 题 × 4 + 60 题 × 2）
- 真实鼠标点击 2 个（桌面 1280×900 + iPhone 390×844 DPR3）
- 全部 8 个场景零 JS 错误、零 console 错误
- 维度方向自动断言（极端答案验证游标位置）

## 📜 许可

MIT License © 2026 [ocean88mm](https://github.com/ocean88mm)

---

> 🐾 *没有标准答案，凭直觉作答最准。分享给朋友看看 ta 是哪种猫吧。*
