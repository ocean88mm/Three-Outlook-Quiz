// build_quiz.js — 生成奶油咖啡风 27 种结果的喵喵三观测评 HTML
const fs = require('fs');
const path = require('path');

// 第 1~30 题（精简模式即用这 30）
const QUESTIONS = [
  {dim:"RE", q:"看到一部很感人的电影时，你会：", opts:["分析剧情逻辑和拍摄手法","思考它想传达的道理","暂时被情绪带走，但很快走出","跟着哭/笑，融入剧情","泪流满面，久久无法平静"]},
  {dim:"RE", q:"做重要决定时，你更倾向于：", opts:["列利弊清单计算","查资料、咨询专家","逻辑+直觉一半一半","凭感觉再补充理由","跟着内心走，相信直觉"]},
  {dim:"RE", q:"对「命运」这件事，你的看法是：", opts:["不存在，全是因果","可以分析但不迷信","部分相信，半信半疑","冥冥之中自有安排","命中注定，缘分天定"]},
  {dim:"RE", q:"朋友失恋找你倾诉，你会：", opts:["分析对方哪里有问题，给建议","理性分析关系问题","先安慰再分析","陪着哭一会儿","紧紧抱住，什么都不说"]},
  {dim:"RE", q:"看到一朵很美的花，你的第一反应是：", opts:["这是什么品种的","想知道它怎么长成这样","拍张照存着","好美啊，心情变好了","被美哭，感觉与之共鸣"]},
  {dim:"PH", q:"对未来五年的规划：", opts:["有详细到每年的目标","有大致方向和阶段","知道大致想要什么","有梦想但没具体计划","顺其自然，未来再说"]},
  {dim:"PH", q:"听到「梦想」这个词，你想到的是：", opts:["不切实际的空想","有方向才能实现的目标","可以追求的人生光","支撑活下去的火","生命的全部意义"]},
  {dim:"RE", q:"科学和艺术，你更喜欢：", opts:["科学，逻辑清晰","偏科学一点","都喜欢，看心情","偏艺术一点","艺术，有灵魂"]},
  {dim:"PH", q:"对「仪式感」的态度：", opts:["浪费时间和钱","可有可无","偶尔来一下挺好","很重要，让生活有滋味","必不可少，是生活的灵魂"]},
  {dim:"RE", q:"宇宙的意义：", opts:["物理规律的产物，没意义","由我们自己赋予","存在即意义","是个美丽的奇迹","充满了爱与连接"]},
  {dim:"PH", q:"理想的生活节奏：", opts:["高强度奋斗，快速成长","稳步推进，按部就班","张弛有度，劳逸结合","慢节奏，享受当下","随心而活，云淡风轻"]},
  {dim:"IC", q:"工作 vs 家庭/朋友 时间冲突时：", opts:["工作优先，事业重要","大部分时间给工作","看具体情况","偏向家庭朋友","家人朋友永远第一位"]},
  {dim:"PH", q:"对「安稳」的看法：", opts:["安稳=温水煮青蛙","稳定中要有进取","平衡安稳和挑战","安稳让人安心","安稳是最大的幸福"]},
  {dim:"IC", q:"做重大人生决定时，你最看重：", opts:["完全自己做主","主要自己定，参考少量意见","自己和家人一起商量","家人意见占大头","跟着家人/集体的安排"]},
  {dim:"PH", q:"对「诗和远方」：", opts:["现实点吧，先赚钱","偶尔做做梦无妨","工作之余追求一下","生命中很重要","为之而活也值得"]},
  {dim:"IC", q:"在群体中，你通常是：", opts:["独行侠，自己玩自己的","保持距离，不太合群","看情况融入或独处","喜欢热闹，常参与","集体活动我必到"]},
  {dim:"PH", q:"看到流浪小动物，你会：", opts:["可怜，但与我无关","捐点钱给救助站","有空时帮一下","会想办法照顾它","可能直接带回家"]},
  {dim:"IC", q:"对传统节日的态度：", opts:["可有可无，自己过自己的","偶尔过，不拘形式","按习俗过，不刻意","重视，会精心准备","必须仪式感拉满，全家团聚"]},
  {dim:"PH", q:"如果有一笔意外之财，你会：", opts:["全部存起来/投资","大部分存，少部分花","存一半花一半","拿出来好好享受一下","买一直想要的浪漫之物"]},
  {dim:"IC", q:"朋友落难，你愿意付出多少：", opts:["量力而行，不影响自己","在自己能力范围内帮","看交情，关系好就多帮","愿意承担一些代价","哪怕委屈自己也要帮"]},
  {dim:"IC", q:"成功的定义是：", opts:["实现个人目标","赚到足够多的钱/地位","活成自己想要的样子","让在乎的人为你骄傲","对社会/家庭有所贡献"]},
  {dim:"PH", q:"金钱在你心中的地位：", opts:["最重要，能解决 90% 问题","非常重要，越多越好","重要，但不是全部","够用就好","钱够花就行，更看重精神"]},
  {dim:"IC", q:"如果工作和兴趣冲突：", opts:["选工作，兴趣业余搞","工作优先，兴趣兼顾","看哪个回报大","选兴趣，找方法谋生","当然选兴趣，钱不重要"]},
  {dim:"RE", q:"对「真理」的看法：", opts:["客观存在，可被证实","可以无限接近","因人而异","随心境变化","真理在心中"]},
  {dim:"IC", q:"个人自由 vs 社会规则：", opts:["规则是约束，自由优先","在不违法范围内自由","平衡两者","遵守规则更重要","集体和谐高于个人"]},
  {dim:"PH", q:"看待死亡：", opts:["生物现象的终结","活着才重要，少想这些","生命的自然环节","重要的是过程而非长度","是另一段旅程的开始"]},
  {dim:"IC", q:"做选择时优先级：", opts:["我自己的感受最重要","先考虑自己再兼顾别人","平衡自己和他人","常常优先他人感受","几乎都优先别人/家人"]},
  {dim:"RE", q:"信仰这件事：", opts:["不需要，相信自己","信科学就够了","保持开放心态","愿意相信美好的力量","有坚定的精神信仰"]},
  {dim:"PH", q:"如果只剩一年生命，你会：", opts:["把工作/事业收尾好","赚足钱给家人留下","完成一直想做的事","环游世界，谈一场恋爱","和爱的人安静度过每一天"]},
  {dim:"IC", q:"什么样的活法最有价值：", opts:["活成独一无二的自己","实现自我成长和成就","平衡自我与他人","为爱的人付出","为更大的群体做贡献"]}
];

// 精准模式追加的 30 题（与上 30 题不重复，互补加深采样）
const EXTRA_QUESTIONS = [
  {dim:"RE", q:"读到一段哲理金句时：", opts:["先思考它的论证逻辑","判断它是否站得住脚","品味意思，存下来","被打动，分享给朋友","当场感动到鼻酸"]},
  {dim:"RE", q:"做家务时你的内心戏：", opts:["规划好步骤再开始","边干边优化流程","随手做，不太想","开音乐边干边享受","脑子里突然冒出小灵感"]},
  {dim:"PH", q:"周末最理想的安排：", opts:["梳理本周复盘+下周计划","学个新技能/读本书","随性散步+下个馆子","咖啡+电影+发呆","完全不安排，看心情"]},
  {dim:"IC", q:"朋友办婚礼远在外地：", opts:["在线送礼即可","看时间安排","看交情，关系好就去","只要能挪开都会去","必到，再难也安排"]},
  {dim:"RE", q:"看到一个有趣的现象，你会：", opts:["上网搜原理","记下来空时研究","跟人聊聊看法","拍下来发朋友圈","沉浸地享受这份惊喜"]},
  {dim:"PH", q:"装修一个新家，你最在乎：", opts:["收纳与功能","耐用与性价比","风格与功能平衡","审美与氛围","承载回忆的细节"]},
  {dim:"IC", q:"陌生场合自我介绍时：", opts:["报名字和职业就行","加点最近在做的事","视氛围决定深浅","愿意分享个人爱好","乐于讲述自己的故事"]},
  {dim:"RE", q:"对'巧合'的解读：", opts:["纯概率事件","可解释的偶然","有趣的小奇遇","冥冥之中的提示","一定有意义"]},
  {dim:"PH", q:"看一部新剧，你会：", opts:["选评分最高的","选题材感兴趣的","推荐什么看什么","看封面/海报的感觉","看心情切换"]},
  {dim:"IC", q:"加入一个新团队，你会：", opts:["先观察规则","快速找到自己价值点","循序融入","主动认识每个人","组织一次破冰小活动"]},
  {dim:"RE", q:"对'好运/厄运'的态度：", opts:["不存在，只有概率","可参考但不依赖","半信半疑","会注意吉日","郑重对待，会去拜拜"]},
  {dim:"PH", q:"理想的退休生活：", opts:["继续做有挑战的事","换种方式赚钱","旅居+学习","养花、做饭、看书","和爱的人慢慢老去"]},
  {dim:"IC", q:"家人想让你做你不喜欢的工作：", opts:["拒绝，自己说了算","沟通，但会坚持自己","折中找平衡","会考虑家人意愿","顺从家人安排"]},
  {dim:"PH", q:"对'断舍离'的态度：", opts:["定期清理，物品越少越好","按需精简","平衡留与舍","难舍有故事的物品","几乎舍不得扔"]},
  {dim:"RE", q:"做决策前你最看重：", opts:["数据与事实","专家与经验","正反观点都听","内心直觉","身边人的感受"]},
  {dim:"IC", q:"过年期间，你更倾向于：", opts:["独自在城里安静过","和少数密友过","按家人安排","回家团圆+部分自由","全程参与亲戚走动"]},
  {dim:"PH", q:"工作中遇到突发任务：", opts:["立刻列优先级","拉群对齐范围","边做边沟通","先评估能否拒绝","顺其自然，做到哪算哪"]},
  {dim:"IC", q:"看到同事在做不公平的事：", opts:["事不关己","看具体情况","必要时私下提醒","会站出来表达","公开抵制并联合反对"]},
  {dim:"RE", q:"你怎么看'人性本善/本恶'：", opts:["都不是，是环境塑造","偏中性，需要规则","半善半恶，看处境","本善，但会被伤害","本善，相信人心"]},
  {dim:"PH", q:"购物时你常常：", opts:["列清单，按计划买","对比性价比再买","看到合适就买","为颜值/氛围买单","为情绪/纪念意义买"]},
  {dim:"IC", q:"理想的居住状态：", opts:["独立小公寓","和密友合租","小家庭三口之家","大家庭其乐融融","村落式邻里互助"]},
  {dim:"RE", q:"听到一则坏消息时：", opts:["先核实信源","分析影响范围","稍微难过一下","会心情低落","共情到自己也难受"]},
  {dim:"PH", q:"对一项长期目标，你倾向：", opts:["拆 OKR，按月推进","定大方向，灵活调整","保留弹性空间","顺势而为","遇到再说"]},
  {dim:"IC", q:"你愿意为家人放弃的事：", opts:["不愿意放弃个人发展","小幅让步","具体看情况","愿意做出大调整","愿意放弃几乎所有"]},
  {dim:"RE", q:"科幻 vs 言情，你更喜欢：", opts:["硬核科幻","软科幻/悬疑","看心情","治愈/温情","纯爱/眼泪片"]},
  {dim:"PH", q:"对'网红打卡'的看法：", opts:["浪费时间","偶尔可以","看心情","喜欢仪式感的氛围","必要！要拍照留念"]},
  {dim:"IC", q:"朋友圈/社交媒体的更新频率：", opts:["几乎不发","重要事才发","看心情","常分享生活","每天都发，喜欢互动"]},
  {dim:"PH", q:"出门旅行你的行李：", opts:["精简至最少","按清单准备","看天数","怕缺东西多带些","乐于带些'氛围物品'"]},
  {dim:"RE", q:"看一篇争议性文章后：", opts:["看评论区找证据","会查反方观点","按自己判断","跟着情绪走","深受触动转发"]},
  {dim:"IC", q:"对'人脉'的看法：", opts:["不重要，靠实力","加分项，不刻意","看缘分","重要，要好好维护","越广越好，认真经营"]}
];

const TYPES = {
  "RPI":{emoji:"🦉",name:"理性思考者",tag:"独立·冷静·清醒",
    overview:"你是典型的理性派，看世界像看一盘棋——逻辑清晰、目标明确、自我驱动。你不容易被情绪左右，做决策果断高效。在群体中常是被依赖的「清醒者」，但要小心别让理性挡住了温度。",
    traits:["逻辑控","独立自主","目标导向","冷静高效","判断力强"],
    advice:"适当让感性进来透透气，世界会变得更立体。"},
  "RPN":{emoji:"🛡️",name:"冷静守望者",tag:"稳健·通透·不偏倚",
    overview:"你理性又务实，却不偏向自我或集体，像一位站在岸边的守望者——不轻易下水，但当有人需要时总在场。你做事稳，说话有分寸，是团队里让人放心的锚。",
    traits:["沉稳","理智","有分寸","务实","可信赖"],
    advice:"偶尔走下瞭望台，参与进来会更鲜活。"},
  "RPC":{emoji:"🏯",name:"务实守护者",tag:"可靠·稳重·有担当",
    overview:"你是大家的「定海神针」——理性务实，重视家庭和集体，承担责任不带情绪化。你做事稳，做人靠谱，是能让别人安心睡觉的那种人。但有时候过于压抑自己，记得也要照顾自己的需要。",
    traits:["责任心强","稳健可靠","顾全大局","脚踏实地","值得信赖"],
    advice:"你不是只为别人活的，请也给自己一点偏爱。"},
  "RMI":{emoji:"🧭",name:"清醒行者",tag:"理智·笃定·自驱",
    overview:"你理性清醒，人生态度既不狂奔也不躺平，走的是自己的节奏。你是那种不会被大浪潮卷走，却一直在前进的人——有方向，也有边界。",
    traits:["自驱力","清醒","独立","节奏感","有边界"],
    advice:"允许自己偶尔偏离轨道，人生不是直线。"},
  "RMN":{emoji:"🗝️",name:"中庸哲人",tag:"冷静·平衡·沉着",
    overview:"理性、平衡、不偏——你是朋友圈的「人间清醒」代表。看问题通透，做事进退有度，不跟随潮流也不逆着人群。你像一把钥匙，不张扬却关键。",
    traits:["通透","不偏倚","沉着","包容","洞察力"],
    advice:"表达出你的观点，世界需要更多清醒的声音。"},
  "RMC":{emoji:"🏛️",name:"稳健桥梁者",tag:"理性·顾全·居中",
    overview:"你是典型的「协调者」——理性冷静，看重集体和谐，又能在各方诉求之间搭桥。没有你，很多事情会失衡。你像建筑里的承重墙，低调却不可或缺。",
    traits:["协调力","大局观","冷静","可靠","凝聚他人"],
    advice:"承重墙也会疲惫，记得定期给自己减压。"},
  "RHI":{emoji:"🚀",name:"自由开拓者",tag:"独立·远见·不羁",
    overview:"理性的脑子配上浪漫的心，再加一个不愿被束缚的灵魂——你是天生的开拓者。你有清晰的思考力，又敢做别人不敢做的事，把「梦想」当成「待办事项」。世界因为你这样的人而前进。",
    traits:["远见者","创造力","独立思考","行动派","不畏改变"],
    advice:"路上记得回头看看支持你的人。"},
  "RHN":{emoji:"🌠",name:"理想摆渡人",tag:"浪漫·清醒·连接",
    overview:"你有理想，也有理智。你既不是狂热派也不是冷漠派，而是那种能把远方和人间同时放进心里的人。你擅长把一个浪漫的点子落成一件具体的事。",
    traits:["浪漫务实兼具","连接者","冷静","有理想","执行力"],
    advice:"相信自己的想象力，它比你以为的更值钱。"},
  "RHC":{emoji:"✨",name:"理想建造者",tag:"使命感·深思·温柔有力",
    overview:"你脑子里有蓝图，心里有人间。你用理性规划路径，用理想照亮方向，又始终把「我们」放在「我」的前面。你是会真正改变小世界的那种人——可能是一个团队、一个社区、或一个家庭。",
    traits:["有使命感","深度思考","温柔坚定","凝聚他人","长期主义"],
    advice:"承担多了别忘了喘气，伟大也需要休息。"},

  "BPI":{emoji:"🐺",name:"独立务实派",tag:"自立·踏实·不将就",
    overview:"你务实独立，不爱感情用事也不会太冷漠，走的是一条「靠自己」的路。你不喜欢依赖别人，也不喜欢被拖累——活得体面，稳稳的。",
    traits:["独立","务实","不将就","有主见","自给自足"],
    advice:"接受帮助不等于软弱，有人愿意陪你走是福气。"},
  "BPN":{emoji:"🐢",name:"平衡生活家",tag:"稳健·松弛·分寸",
    overview:"你是生活的「配平大师」——不偏感性不偏理性，不独来独往也不热衷集体，节奏稳，心态松。你不焦虑，也不躺平，过得刚刚好。",
    traits:["松弛感","分寸感","稳健","低内耗","生活家"],
    advice:"你的平衡感是一种天赋，别小看它。"},
  "BPC":{emoji:"🐝",name:"责任实干家",tag:"务实·顾家·扎实",
    overview:"你是团队里那种「把事情做完」的人。踏实、顾家、肯付出，把集体看得很重。你不是聚光灯下的人，但很多聚光灯下的人都靠你支撑着。",
    traits:["踏实","尽责","团队型","稳重","靠谱"],
    advice:"你值得被看见，别总站在幕后。"},
  "BMI":{emoji:"🐈",name:"佛系独行猫",tag:"自在·不争·随性",
    overview:"你活得挺佛——不卷、不争、不凑热闹，自己一个人也能过得很好。别人眼里你可能「淡淡的」，但其实你内心挺清醒，只是不太想折腾。",
    traits:["佛系","自洽","独立","松弛","不内卷"],
    advice:"偶尔用力一次，你会惊讶自己能到哪里。"},
  "BMN":{emoji:"☯️",name:"中正之人",tag:"通透·不偏·如水",
    overview:"你是真正意义上的「不偏」。理性与感性之间、务实与浪漫之间、个人与集体之间，你都能自由切换。你像水——没有固定形状，却能容纳万物。",
    traits:["通透","灵活","包容","平衡","如水"],
    advice:"有时候也需要一个立场，别总在中间。"},
  "BMC":{emoji:"🐘",name:"温和同行者",tag:"平衡·群处·稳当",
    overview:"你是那种能和大多数人和平共处的人——不张扬、不排斥、不冲突。你喜欢在一个群体里慢慢走，而不是一个人狂奔。你给人的感觉像温水，舒服。",
    traits:["温和","群处型","稳当","善合作","包容"],
    advice:"别忘了偶尔表达自己的偏好，你也可以有棱角。"},
  "BHI":{emoji:"🦋",name:"诗意独行侠",tag:"浪漫·自由·不羁",
    overview:"你浪漫，又独立；感性，但没到失控。你不喜欢被世俗捆住，也不愿意为了集体牺牲自己。你的人生像一首散文诗——自由自在，但有章法。",
    traits:["浪漫","独立","自由","有灵气","真诚"],
    advice:"独行也可以结伴，不必一直一个人。"},
  "BHN":{emoji:"🎐",name:"风铃诗人",tag:"温柔·随风·中正",
    overview:"你浪漫但不偏激，温柔但不讨好。像挂在檐下的风铃——风来则响，风停则静。别人听到你，会觉得心里松了一下。",
    traits:["温柔","灵气","不激烈","有诗意","松弛"],
    advice:"偶尔主动发出声音，别只等风来。"},
  "BHC":{emoji:"🌷",name:"柔和理想家",tag:"浪漫·顾人·平和",
    overview:"你有一颗浪漫的心，也有一份想把身边人都照顾好的温柔。你不追求轰轰烈烈，但会让你所在的地方变得更柔软、更有人味。",
    traits:["温柔","浪漫","顾家","平和","治愈"],
    advice:"先把自己照顾好，温柔才有底气。"},

  "EPI":{emoji:"🌸",name:"感性自由派",tag:"敏感·独立·真实",
    overview:"你活得真实，活得自我。能感受到别人感受不到的细腻情绪，又坚持不被任何人「应该」绑架。表面随性，内核坚硬。你的人生关键词是「忠于自己的感受」。",
    traits:["敏锐感受","真我至上","直觉强","独立思考","拒绝伪装"],
    advice:"别忘了世界很大，偶尔也让别人的故事进来。"},
  "EPN":{emoji:"🍡",name:"温柔实干家",tag:"共情·务实·顾己",
    overview:"你感性，但脚踏实地；温柔，但不牺牲自己。你懂别人的情绪，也拎得清自己的节奏。你是一种罕见的「柔软又稳」的存在。",
    traits:["共情力","务实","有主见","温柔","稳定"],
    advice:"你其实比自己想的更有力量。"},
  "EPC":{emoji:"🌿",name:"温暖照顾者",tag:"善良·共情·踏实",
    overview:"你是世界上最容易让人放下防备的那种人。共情力满分，又务实可靠，常常是朋友圈的「妈妈」或「姐姐」角色。你为别人付出从不计较，但请记得：你自己的快乐也很重要。",
    traits:["共情力强","温柔可靠","懂得倾听","愿意付出","治愈系"],
    advice:"先把自己照顾好，才能持续地温暖别人。"},
  "EMI":{emoji:"🐑",name:"轻盈漫游者",tag:"随性·真诚·松弛",
    overview:"你感性但不沉重，独立但不孤高。人生对你来说更像一次次漫游——不设太多目的，但每一步都真诚。你身上有一种让人想靠近的轻盈感。",
    traits:["松弛","真诚","感性","自由","有趣"],
    advice:"漫游也需要一点方向，不然容易累。"},
  "EMN":{emoji:"🍵",name:"静水深流",tag:"温柔·不争·内省",
    overview:"你表面温和不争，内里情感丰沛、思考深远。你不喜欢喧嚣，却比谁都看得清。你像一杯静静放着的茶——第一口淡，越喝越有味。",
    traits:["内敛","感性","深思","不争","有余韵"],
    advice:"让更多人尝到你的味道，不用总藏着。"},
  "EMC":{emoji:"🧸",name:"温柔守护者",tag:"共情·集体·温暖",
    overview:"你是那种会让群体更温暖的人——敏感、善良、顾大家。你不一定是最耀眼的，但你在的地方氛围一定不差。你是柔软型的守护者。",
    traits:["温柔","共情","顾家","善良","守护"],
    advice:"偶尔也接受别人的守护，你也是被爱的人。"},
  "EHI":{emoji:"🎨",name:"浪漫艺术家",tag:"自由·灵感·燃烧",
    overview:"你是天生的艺术灵魂——感性饱满、浪漫到底、又不愿被任何规则定义。你看到的世界比别人多一层颜色，听到的比别人多一段旋律。你为美而活，为爱而燃。",
    traits:["感受丰沛","创造力","浪漫主义","追求自由","灵感型"],
    advice:"现实是地基，记得偶尔下来踩一踩土。"},
  "EHN":{emoji:"🕊️",name:"诗心旅人",tag:"感性·浪漫·温和",
    overview:"你感性、浪漫，又带着一份温和的中立。你不会走极端，也不愿过得太平淡。你像一个带着诗集旅行的人——路过哪里，都会留下一点温柔。",
    traits:["浪漫","温和","有诗意","细腻","旅人气质"],
    advice:"把你感受到的写出来，它会治愈别人。"},
  "EHC":{emoji:"💝",name:"治愈共情者",tag:"柔软·深情·奉献",
    overview:"你是真正用爱在生活的人。能感受别人的痛和喜，又愿意为爱付出一切。你相信温柔比锋利更有力量，相信团圆比自由更值得守护。你是这个世界的软肋，也是它的解药。",
    traits:["深度共情","柔软善良","奉献精神","重情重义","守护他人"],
    advice:"爱自己 > 爱别人。请把自己也放进你照顾的名单里。"}
};

const css = `
:root{
  --bg1:#FFF6EC; --bg2:#FFEBDA; --card:#FFFBF4;
  --line:#3B2A1E; --sub:#8C6B54;
  --latte:#E8C9A6; --caramel:#D49A6A; --caramel-d:#B77846;
  --cream:#FFE2BA; --pink:#FFB6A3; --pink-d:#F08A7A;
  --matcha:#B6D3A3; --cherry:#E56B6F; --milk:#FFFDF8;
  --shadow:rgba(59,42,30,.18);
}
*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{min-height:100%;font-family:-apple-system,"PingFang SC","Nunito","Comic Sans MS",sans-serif;color:var(--line);
  background:radial-gradient(1200px 600px at 10% 0%,#FFE8D0 0%,transparent 60%),
    radial-gradient(900px 500px at 100% 100%,#FCD9BF 0%,transparent 55%),
    linear-gradient(180deg,var(--bg1),var(--bg2));background-attachment:fixed;}
body::before{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;
  background-image:
    radial-gradient(circle at 12% 18%,var(--latte) 4px,transparent 5px),
    radial-gradient(circle at 86% 14%,var(--matcha) 4px,transparent 5px),
    radial-gradient(circle at 22% 82%,var(--pink) 4px,transparent 5px),
    radial-gradient(circle at 78% 88%,var(--caramel) 4px,transparent 5px),
    radial-gradient(circle at 50% 42%,#F5D7B5 3px,transparent 4px);
  opacity:.55;animation:floaty 14s ease-in-out infinite alternate;}
@keyframes floaty{0%{transform:translateY(0)}100%{transform:translateY(-12px)}}
.app{max-width:560px;margin:0 auto;padding:26px 18px calc(48px + env(safe-area-inset-bottom));position:relative;z-index:1;min-height:100vh;animation:fadeIn .5s ease both;}
@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;
  border:2.5px solid var(--line);border-radius:999px;padding:13px 28px;font-size:15px;font-weight:800;color:var(--line);
  cursor:pointer;box-shadow:3px 3px 0 var(--line);background:var(--cream);font-family:inherit;
  -webkit-appearance:none;appearance:none;
  touch-action:manipulation;user-select:none;
  transition:transform .12s cubic-bezier(.4,1.6,.5,1), box-shadow .12s, filter .15s;}
.btn:hover{filter:brightness(1.04)}
.btn:active{transform:translate(2px,2px) scale(.97);box-shadow:1px 1px 0 var(--line)}
.btn.pink{background:var(--pink)} .btn.caramel{background:var(--caramel);color:#fff}
.btn.matcha{background:var(--matcha)} .btn.latte{background:var(--latte)}
.btn[disabled]{opacity:.45;cursor:not-allowed;transform:none;box-shadow:3px 3px 0 var(--line)}

.welcome{text-align:center;padding:18px 8px 20px;animation:pop .5s cubic-bezier(.4,1.6,.5,1) both}
@keyframes pop{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}
.hero-wrap{width:170px;height:170px;margin:0 auto 14px;
  background:radial-gradient(circle at 35% 35%,#FFF4E2,var(--cream));
  border:3px solid var(--line);border-radius:50%;box-shadow:6px 6px 0 var(--line);
  display:flex;align-items:center;justify-content:center;position:relative;animation:bob 3.4s ease-in-out infinite;}
@keyframes bob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}}
.hero-wrap::after{content:"";position:absolute;left:50%;bottom:-16px;transform:translateX(-50%);
  width:80px;height:12px;background:var(--shadow);border-radius:50%;filter:blur(2px);animation:shadowBob 3.4s ease-in-out infinite;}
@keyframes shadowBob{0%,100%{transform:translateX(-50%) scaleX(1);opacity:.4}50%{transform:translateX(-50%) scaleX(.8);opacity:.25}}
h1{font-size:28px;margin:14px 0 6px;letter-spacing:1.5px}
.subtitle{color:var(--sub);font-size:14px;font-weight:700;margin-bottom:18px}
.info-box{background:var(--card);border:2.5px solid var(--line);border-radius:20px;padding:18px 16px;margin:16px 0 24px;
  text-align:left;box-shadow:3px 3px 0 var(--line);position:relative;}
.info-box::before{content:"☕";position:absolute;top:-14px;right:14px;background:var(--card);border:2.5px solid var(--line);
  border-radius:50%;width:32px;height:32px;display:flex;align-items:center;justify-content:center;font-size:16px;box-shadow:2px 2px 0 var(--line);}
.info-box h3{font-size:15px;margin-bottom:10px}
.info-box ul{list-style:none;padding:0}
.info-box li{padding:6px 0;font-size:13.5px;font-weight:600;display:flex;align-items:flex-start;gap:8px;}
.info-box li::before{content:"🐾";flex-shrink:0}

/* 题量切换 */
.mode-label{font-size:13px;font-weight:800;color:var(--line);margin:4px 0 10px;letter-spacing:1px}
.mode-switch{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px;}
.mode-pill{
  appearance:none;-webkit-appearance:none;font-family:inherit;cursor:pointer;
  background:var(--milk);border:2.5px solid var(--line);border-radius:18px;
  padding:12px 10px 10px;box-shadow:3px 3px 0 var(--line);color:var(--line);
  display:flex;flex-direction:column;align-items:center;gap:2px;
  touch-action:manipulation;user-select:none;
  transition:transform .12s cubic-bezier(.4,1.6,.5,1), box-shadow .12s, background .15s;
}
.mode-pill:hover{background:var(--cream)}
.mode-pill:active{transform:translate(2px,2px) scale(.97);box-shadow:1px 1px 0 var(--line)}
.mode-pill.active{background:var(--pink);transform:translate(1px,1px);box-shadow:1px 1px 0 var(--line);}
.mode-pill.active::before{
  content:"✓";position:absolute;top:-10px;right:-8px;
  background:var(--cherry);color:#fff;border:2px solid var(--line);border-radius:50%;
  width:24px;height:24px;display:flex;align-items:center;justify-content:center;
  font-size:13px;font-weight:900;box-shadow:2px 2px 0 var(--line);
}
.mode-pill{position:relative}
.mode-num{font-size:18px;font-weight:900;letter-spacing:.5px}
.mode-meta{font-size:11px;font-weight:700;color:var(--sub)}
.mode-pill.active .mode-meta{color:var(--line)}

.progress-wrap{background:var(--card);border:2.5px solid var(--line);border-radius:999px;padding:4px;height:32px;
  position:relative;margin-bottom:20px;box-shadow:3px 3px 0 var(--line);overflow:hidden;}
.progress-bar{height:100%;border-radius:999px;background:linear-gradient(90deg,var(--pink),var(--caramel),var(--cream));
  background-size:200% 100%;animation:shine 3s linear infinite;border:1.5px solid var(--line);transition:width .35s cubic-bezier(.4,1.6,.5,1);}
@keyframes shine{from{background-position:0 0}to{background-position:200% 0}}
.progress-text{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:var(--line);}

.question-card{background:var(--card);border:2.5px solid var(--line);border-radius:22px;padding:22px 20px;margin-bottom:18px;
  box-shadow:4px 4px 0 var(--line);animation:slideIn .35s cubic-bezier(.4,1.6,.5,1) both;}
@keyframes slideIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}
.q-head{display:flex;align-items:center;gap:8px;margin-bottom:12px;flex-wrap:wrap}
.q-num{background:var(--pink);border:2px solid var(--line);border-radius:999px;padding:3px 12px;font-size:12px;font-weight:800;}
.q-tag{background:var(--matcha);border:2px solid var(--line);border-radius:999px;padding:3px 10px;font-size:11px;font-weight:800;}
.q-text{font-size:16px;line-height:1.6;font-weight:700;margin-bottom:18px}
.options{display:flex;flex-direction:column;gap:10px}
.option{display:flex;align-items:center;gap:12px;padding:13px 16px;border:2px solid var(--line);border-radius:14px;
  background:var(--milk);cursor:pointer;font-size:14px;font-weight:600;line-height:1.45;
  touch-action:manipulation;user-select:none;
  transition:transform .12s,background .15s,box-shadow .12s;box-shadow:2px 2px 0 var(--line);}
.option:hover{background:var(--cream);transform:translate(-1px,-1px);box-shadow:3px 3px 0 var(--line)}
.option.selected{background:var(--matcha);transform:translate(1px,1px);box-shadow:1px 1px 0 var(--line);}
.option-letter{flex-shrink:0;width:30px;height:30px;background:var(--card);border:2px solid var(--line);
  border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;transition:all .2s;}
.option.selected .option-letter{background:var(--pink);transform:rotate(-12deg) scale(1.08)}
.nav-bar{display:flex;gap:10px;margin-top:18px}
.nav-bar .btn{flex:1;padding:12px}

.result-hero{text-align:center;background:var(--card);border:3px solid var(--line);border-radius:26px;
  padding:26px 18px 22px;margin-bottom:18px;box-shadow:5px 5px 0 var(--line);position:relative;
  animation:pop .5s cubic-bezier(.4,1.6,.5,1) both;}
.result-hero::before{content:"";position:absolute;top:-14px;left:20px;width:38px;height:28px;background:var(--cherry);
  border:2.5px solid var(--line);border-radius:8px;transform:rotate(-8deg);box-shadow:2px 2px 0 var(--line);}
.result-hero::after{content:"NEW";position:absolute;top:-8px;left:24px;font-size:10px;font-weight:900;color:#fff;
  transform:rotate(-8deg);letter-spacing:1px;}
.result-emoji{font-size:84px;line-height:1;margin-bottom:8px;display:inline-block;animation:wiggle 2.2s ease-in-out infinite;}
@keyframes wiggle{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(6deg)}}

/* ==== 超大类型代码卡片 ==== */
.code-card{display:inline-block;margin:6px 0 14px;}
.code-tiles{display:flex;gap:14px;justify-content:center;align-items:flex-start;}
.code-col{display:flex;flex-direction:column;align-items:center;gap:10px}
.code-tile{
  position:relative;
  width:78px;height:96px;
  background:linear-gradient(180deg,#FFFDF8 0%,#FFEFD7 100%);
  border:3px solid var(--line);border-radius:18px;
  box-shadow:4px 4px 0 var(--line);
  display:flex;align-items:center;justify-content:center;
  animation:tilePop .55s cubic-bezier(.4,1.8,.4,1) both;
  overflow:hidden;
}
.code-tile::before{
  content:"";position:absolute;inset:0;
  background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.7),transparent 60%);
  pointer-events:none;
}
.code-col:nth-child(1) .code-tile{background:linear-gradient(180deg,#FFE2BA,#FFB6A3);}
.code-col:nth-child(2) .code-tile{background:linear-gradient(180deg,#FFEDC2,#E8C9A6);}
.code-col:nth-child(3) .code-tile{background:linear-gradient(180deg,#DEEFCE,#B6D3A3);}
@keyframes tilePop{
  0%{opacity:0;transform:translateY(20px) rotate(-8deg) scale(.8)}
  60%{transform:translateY(-4px) rotate(2deg) scale(1.06)}
  100%{opacity:1;transform:none}
}
.code-letter{
  font-size:60px;font-weight:900;line-height:1;color:var(--line);
  letter-spacing:-1px;
  font-family:"Georgia","Cooper Black","Comic Sans MS","PingFang SC",serif;
  text-shadow:2px 2px 0 rgba(255,255,255,.6), 3px 3px 0 var(--shadow);
  position:relative;z-index:1;
}
.code-hint{
  font-size:12px;font-weight:800;color:var(--line);
  letter-spacing:1.5px;
  background:var(--card);
  padding:3px 12px;border-radius:999px;
  border:2px solid var(--line);
  box-shadow:2px 2px 0 var(--line);
  white-space:nowrap;
}
.result-code{display:none}
.result-title{font-size:26px;margin:6px 0;letter-spacing:1.5px}
.result-tagline{color:var(--sub);font-size:13px;font-weight:700;margin-top:4px}
.result-section{background:var(--card);border:2.5px solid var(--line);border-radius:20px;padding:18px;margin-bottom:14px;
  box-shadow:3px 3px 0 var(--line);animation:slideUp .4s ease both;}
.result-section:nth-child(2){animation-delay:.06s}
.result-section:nth-child(3){animation-delay:.12s}
.result-section:nth-child(4){animation-delay:.18s}
.result-section:nth-child(5){animation-delay:.24s}
@keyframes slideUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.result-section h3{font-size:15px;margin-bottom:10px;display:flex;align-items:center;gap:6px;}
.result-section p{font-size:14px;line-height:1.75;font-weight:500}
.traits{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.trait{background:var(--latte);border:2px solid var(--line);border-radius:999px;padding:5px 12px;font-size:12px;font-weight:800;box-shadow:2px 2px 0 var(--line);}
.trait:nth-child(2n){background:var(--pink)} .trait:nth-child(3n){background:var(--matcha)} .trait:nth-child(4n){background:var(--cream)}
.dim-bar{margin:14px 0 18px;padding-bottom:14px;border-bottom:1.5px dashed rgba(59,42,30,.15)}
.dim-bar:last-child{border-bottom:none;padding-bottom:0;margin-bottom:0}
.dim-name{font-size:13px;font-weight:800;color:var(--line);margin-bottom:4px;display:flex;align-items:center;gap:6px;letter-spacing:.5px}
.dim-mid{font-size:11.5px;color:var(--sub);font-weight:700;background:var(--cream);border:1.5px solid var(--line);border-radius:999px;padding:1px 8px;margin-left:4px;}
.dim-labels{display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:var(--sub);margin-bottom:6px;}
.dim-labels b{color:var(--line)}
.dim-track{height:20px;background:#FBE7D2;border:2px solid var(--line);border-radius:999px;position:relative;overflow:visible;
  box-shadow:inset 0 2px 0 rgba(59,42,30,.08);}
.dim-marker{position:absolute;top:50%;transform:translate(-50%,-50%);width:22px;height:22px;background:var(--cherry);
  border:2.5px solid var(--line);border-radius:50%;box-shadow:2px 2px 0 var(--line);transition:left .6s cubic-bezier(.4,1.6,.5,1);}
.dim-marker::after{content:"";position:absolute;inset:4px;border-radius:50%;background:#fff;opacity:.4;}
.dim-hint{font-size:11.5px;color:var(--sub);font-weight:600;margin-top:6px;line-height:1.45}

.toast{position:fixed;top:24px;left:50%;transform:translateX(-50%) translateY(-16px);background:var(--line);color:var(--cream);
  padding:10px 22px;border-radius:999px;font-size:13px;font-weight:700;border:2.5px solid var(--line);box-shadow:3px 3px 0 var(--cherry);
  z-index:300;opacity:0;transition:all .3s;pointer-events:none;}
.toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
.footer-tip{text-align:center;color:var(--sub);font-size:12px;margin-top:18px;font-weight:700;}
.cat-svg{width:132px;height:132px;display:block}
.cat-svg .blush{fill:var(--pink);opacity:.7}
`;

const catSVG = `<svg class="cat-svg" viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
  <path d="M28 44 L22 18 L52 32 Z" fill="#F6C89F" stroke="#3B2A1E" stroke-width="3" stroke-linejoin="round"/>
  <path d="M30 38 L28 24 L44 32 Z" fill="#E56B6F"/>
  <path d="M112 44 L118 18 L88 32 Z" fill="#F6C89F" stroke="#3B2A1E" stroke-width="3" stroke-linejoin="round"/>
  <path d="M110 38 L112 24 L96 32 Z" fill="#E56B6F"/>
  <ellipse cx="70" cy="74" rx="46" ry="42" fill="#FBD9B6" stroke="#3B2A1E" stroke-width="3"/>
  <path d="M44 52 Q50 46 56 52" fill="none" stroke="#C98C5B" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M84 52 Q90 46 96 52" fill="none" stroke="#C98C5B" stroke-width="2.5" stroke-linecap="round"/>
  <ellipse class="blush" cx="44" cy="82" rx="8" ry="5"/>
  <ellipse class="blush" cx="96" cy="82" rx="8" ry="5"/>
  <ellipse cx="54" cy="72" rx="4.5" ry="6" fill="#3B2A1E"/>
  <ellipse cx="86" cy="72" rx="4.5" ry="6" fill="#3B2A1E"/>
  <circle cx="55.6" cy="70" r="1.4" fill="#fff"/>
  <circle cx="87.6" cy="70" r="1.4" fill="#fff"/>
  <path d="M67 82 Q70 86 73 82 Q70 85 67 82 Z" fill="#E56B6F" stroke="#3B2A1E" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M70 86 Q64 94 60 90" fill="none" stroke="#3B2A1E" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M70 86 Q76 94 80 90" fill="none" stroke="#3B2A1E" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M36 86 L22 84 M36 90 L22 94 M104 86 L118 84 M104 90 L118 94" stroke="#3B2A1E" stroke-width="1.6" stroke-linecap="round"/>
</svg>`;

const script = `
const DIM_LABEL = {RE:"世界观", PH:"人生观", IC:"价值观"};
const BASE_QUESTIONS = ${JSON.stringify(QUESTIONS, null, 2)};
const EXTRA_QUESTIONS = ${JSON.stringify(EXTRA_QUESTIONS, null, 2)};
const TYPES = ${JSON.stringify(TYPES, null, 2)};

// 运行时题库与状态
let QUESTIONS = BASE_QUESTIONS.slice();
let answers = new Array(QUESTIONS.length).fill(null);
let cur = 0;
let mode = 30; // 默认 30 题模式

function $(id){return document.getElementById(id)}
function show(id){
  ["screen-welcome","screen-quiz","screen-result"].forEach(s=>{$(s).style.display=(s===id?"block":"none")});
  window.scrollTo(0,0);
}
function toast(msg){
  const el=$("toast"); el.textContent="🐾 "+msg;
  el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),1500);
}
function setMode(m){
  mode = m;
  document.querySelectorAll('.mode-pill').forEach(el=>{
    el.classList.toggle('active', Number(el.dataset.mode)===m);
  });
}
function startTest(){
  QUESTIONS = mode === 60 ? BASE_QUESTIONS.concat(EXTRA_QUESTIONS) : BASE_QUESTIONS.slice();
  answers = new Array(QUESTIONS.length).fill(null);
  cur = 0; show("screen-quiz"); renderQ();
}
function renderQ(){
  const q = QUESTIONS[cur];
  $("progress-bar").style.width = ((cur+1)/QUESTIONS.length*100)+"%";
  $("progress-text").textContent = \`第 \${cur+1} / \${QUESTIONS.length} 题\`;
  const html = \`
    <div class="question-card">
      <div class="q-head">
        <span class="q-num">第 \${cur+1} 题</span>
        <span class="q-tag">\${DIM_LABEL[q.dim]}</span>
      </div>
      <div class="q-text">\${q.q}</div>
      <div class="options">
        \${q.opts.map((opt,i)=>\`
          <div class="option \${answers[cur]===i?'selected':''}" onclick="selectOpt(\${i})">
            <div class="option-letter">\${String.fromCharCode(65+i)}</div>
            <div>\${opt}</div>
          </div>\`).join("")}
      </div>
    </div>\`;
  $("question-area").innerHTML = html;
  $("btn-prev").disabled = cur===0;
  $("btn-next").textContent = cur===QUESTIONS.length-1 ? "查看结果 ✨" : "下一题 →";
}
function selectOpt(i){
  answers[cur] = i; renderQ();
  if (cur < QUESTIONS.length-1){
    setTimeout(()=>{ if(answers[cur]!==null){ cur++; renderQ(); } }, 300);
  }
}
function prevQ(){ if (cur>0){ cur--; renderQ(); } }
function nextQ(){
  if (answers[cur]===null){ toast("先选一个再继续~"); return; }
  if (cur < QUESTIONS.length-1){ cur++; renderQ(); }
  else { computeResult(); }
}
function computeResult(){
  let scores = {RE:0, PH:0, IC:0}, counts = {RE:0, PH:0, IC:0};
  QUESTIONS.forEach((q,i)=>{
    const v = answers[i]; if (v===null) return;
    const s = 2 - v;
    scores[q.dim] += s; counts[q.dim] += 1;
  });
  const norm = (k)=> counts[k]? Math.round(scores[k]/(counts[k]*2)*100):0;
  const reN = norm("RE"), phN = norm("PH"), icN = norm("IC");
  const TH = 20;
  const bucket = (v, hi, mid, lo) => v >= TH ? hi : (v <= -TH ? lo : mid);
  const code = bucket(reN,"R","B","E") + bucket(phN,"P","M","H") + bucket(icN,"I","N","C");
  const t = TYPES[code];

  // ===== 衍生维度计算（自适应 30/60 题）=====
  const subScore = (picks) => {
    let s=0, c=0;
    picks.forEach(([idx, dir])=>{
      const v = answers[idx]; if (v===null) return;
      s += dir * (2 - v); c += 1;
    });
    return c ? Math.round(s/(c*2)*100) : 0;
  };
  // 基础 30 题对应的题号映射
  const baseMap = {
    plan:    [[1,+1],[5,+1],[10,+1],[18,+1]],
    push:    [[10,+1],[12,+1]],
    money:   [[18,+1],[21,+1],[22,+1]],
    faith:   [[2,+1],[9,+1],[23,+1],[27,+1]],
    empath:  [[3,+1],[4,+1],[16,+1],[19,+1]],
    risk:    [[12,-1],[18,+1],[11,-1]],
    timev:   [[8,-1],[23,-1],[28,-1]],
    social:  [[15,+1],[17,+1]],
    grow:    [[10,+1],[20,+1]],
    aesth:   [[4,-1],[6,-1],[8,-1]],
    freedom: [[15,-1],[24,-1]]
  };
  // 额外 30 题对应的题号映射（题号在 30~59）
  const extraMap = {
    plan:    [[31,+1],[32,+1],[44,+1],[46,+1],[52,+1]],
    push:    [[32,+1],[46,+1]],
    money:   [[49,+1],[57,+1],[56,-1]],
    faith:   [[37,+1],[40,+1],[48,+1],[58,-1]],
    empath:  [[34,+1],[51,+1]],
    risk:    [[33,-1],[55,+1],[57,+1]],
    timev:   [[41,-1],[42,-1],[55,-1]],
    social:  [[36,+1],[45,+1],[50,+1],[56,+1]],
    grow:    [[32,+1],[41,+1],[52,+1]],
    aesth:   [[35,-1],[49,-1],[55,-1],[57,-1]],
    freedom: [[36,-1],[42,-1],[53,-1]]
  };
  const pickFor = (key) => mode === 60 ? baseMap[key].concat(extraMap[key]) : baseMap[key];
  const extra = {
    plan:    subScore(pickFor("plan")),
    push:    subScore(pickFor("push")),
    money:   subScore(pickFor("money")),
    faith:   subScore(pickFor("faith")),
    empath:  subScore(pickFor("empath")),
    risk:    subScore(pickFor("risk")),
    timev:   subScore(pickFor("timev")),
    social:  subScore(pickFor("social")),
    grow:    subScore(pickFor("grow")),
    aesth:   subScore(pickFor("aesth")),
    freedom: subScore(pickFor("freedom"))
  };

  renderResult(t, code, {RE:reN, PH:phN, IC:icN}, extra);
  show("screen-result");
}
function renderResult(t, code, dims, extra){
  const dimBar = (icon, leftLabel, rightLabel, val, hint) => {
    // val ∈ [-100, +100]：正值=偏左端，负值=偏右端
    // 游标位置：左端在 0%，右端在 100%；val=+100 → pos=0；val=-100 → pos=100
    const pos = Math.max(4, Math.min(96, 50 - val/2));
    const TH = 20;
    let leftBold=leftLabel, rightBold=rightLabel, midNote="";
    if (val >= TH) leftBold = \`<b>\${leftLabel}</b>\`;
    else if (val <= -TH) rightBold = \`<b>\${rightLabel}</b>\`;
    else midNote = \`<span class="dim-mid">· 平衡</span>\`;
    return \`
      <div class="dim-bar">
        <div class="dim-name">\${icon}\${midNote}</div>
        <div class="dim-labels"><span>\${leftBold}</span><span>\${rightBold}</span></div>
        <div class="dim-track"><div class="dim-marker" style="left:\${pos}%"></div></div>
        \${hint? \`<div class="dim-hint">\${hint}</div>\` : ""}
      </div>\`;
  };
  // 把 code 拆成 3 个字符卡片，每个一个字母 + 维度 hint
  const CODE_HINTS = {
    R:"理性", E:"感性", B:"平衡",
    P:"务实", H:"浪漫", M:"中和",
    I:"个人", C:"集体", N:"居中"
  };
  const codeChars = code.split("").map((ch,i)=>\`
    <div class="code-col">
      <div class="code-tile" style="animation-delay:\${i*120}ms">
        <div class="code-letter">\${ch}</div>
      </div>
      <div class="code-hint">\${CODE_HINTS[ch]||""}</div>
    </div>\`).join("");

  $("screen-result").innerHTML = \`
    <div class="result-hero">
      <div class="result-emoji">\${t.emoji}</div>
      <div class="result-tagline" style="margin-bottom:10px;font-size:12px;letter-spacing:3px;text-transform:uppercase;">your type</div>
      <div class="code-card">
        <div class="code-tiles">\${codeChars}</div>
      </div>
      <div class="result-title">\${t.name}</div>
      <div class="result-tagline">\${t.tag}</div>
    </div>
    <div class="result-section">
      <h3>🌟 你是这样的</h3>
      <p>\${t.overview}</p>
    </div>
    <div class="result-section">
      <h3>🐾 关键词</h3>
      <div class="traits">\${t.traits.map(x=>\`<span class="trait">\${x}</span>\`).join("")}</div>
    </div>
    <div class="result-section">
      <h3>📊 三观维度</h3>
      \${dimBar("🧠 思维方式","理性","感性",dims.RE,"如何认识与解释世界")}
      \${dimBar("⚡ 生活态度","务实","浪漫",dims.PH,"如何过日子、做选择")}
      \${dimBar("🚪 关系取向","个人","集体",dims.IC,"自我边界与归属感的平衡")}
      \${dimBar("🎯 决策风格","计划型","直觉型",extra.plan,"做事偏规划还是凭感觉")}
      \${dimBar("🔥 能量倾向","进取","松弛",extra.push,"对节奏与压力的偏好")}
      \${dimBar("💞 共情程度","克制","共情",extra.empath,"对他人情绪的卷入度")}
      \${dimBar("🔋 社交电量","内向","外向",extra.social,"独处还是群体充电")}
      \${dimBar("🎢 风险偏好","求稳","冒险",extra.risk,"安全感 vs 不确定性")}
      \${dimBar("🌱 成长动机","进化","知足",extra.grow,"是否持续打磨自己")}
      \${dimBar("💰 金钱观","物质","精神",extra.money,"金钱在你心中的位置")}
      \${dimBar("🌌 信念色彩","怀疑","信仰",extra.faith,"对命运、宇宙、信仰的态度")}
      \${dimBar("⏳ 时间观","当下","远见",extra.timev,"注重眼前还是未来")}
      \${dimBar("🎨 美学敏感","实用","美感",extra.aesth,"对美与仪式感的感知度")}
      \${dimBar("🕊️ 自由度","守规","自由",extra.freedom,"边界与规则的容忍度")}
    </div>
    <div class="result-section" style="background:var(--cream)">
      <h3>💡 一句话建议</h3>
      <p>\${t.advice}</p>
    </div>
    <div class="nav-bar">
      <button class="btn latte" onclick="show('screen-welcome')">🏠 回到首页</button>
      <button class="btn pink" onclick="startTest()">🔄 重新测试</button>
    </div>
    <div class="footer-tip">分享给朋友看看 ta 是哪种猫吧 🐱</div>
  \`;
}
show("screen-welcome");
`;

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="三观测评">
<title>🐱 喵喵三观测评</title>
<style>${css}</style>
</head>
<body>
<div class="app">
  <div id="screen-welcome">
    <div class="welcome">
      <div class="hero-wrap">${catSVG}</div>
      <h1>喵喵三观测评</h1>
      <div class="subtitle">~ 测出你的世界观 / 人生观 / 价值观 ~</div>
      <div class="info-box">
        <h3>🌟 测试说明</h3>
        <ul>
          <li>覆盖 <b>世界观、人生观、价值观</b> 三大维度</li>
          <li>结果共 <b>27 种人格</b> + <b>14 条精细维度</b></li>
          <li>没有标准答案，凭直觉作答最准 🐾</li>
        </ul>
      </div>
      <div class="mode-label">🎯 选择题量</div>
      <div class="mode-switch">
        <button class="mode-pill active" data-mode="30" onclick="setMode(30)">
          <div class="mode-num">30 题</div>
          <div class="mode-meta">约 5 分钟 · 快测</div>
        </button>
        <button class="mode-pill" data-mode="60" onclick="setMode(60)">
          <div class="mode-num">60 题</div>
          <div class="mode-meta">约 10 分钟 · 精准</div>
        </button>
      </div>
      <button class="btn pink" onclick="startTest()">开始测试 ✨</button>
    </div>
  </div>
  <div id="screen-quiz" style="display:none">
    <div class="progress-wrap">
      <div class="progress-bar" id="progress-bar" style="width:0%"></div>
      <div class="progress-text" id="progress-text">第 1 / 30 题</div>
    </div>
    <div id="question-area"></div>
    <div class="nav-bar">
      <button class="btn latte" id="btn-prev" onclick="prevQ()">← 上一题</button>
      <button class="btn matcha" id="btn-next" onclick="nextQ()">下一题 →</button>
    </div>
    <div class="footer-tip">凭直觉选择，不要纠结哦 🐾</div>
  </div>
  <div id="screen-result" style="display:none"></div>
</div>
<div class="toast" id="toast"></div>
<script>${script}</script>
</body>
</html>`;

const out = "C:\\\\Users\\\\Administrator\\\\Desktop\\\\index.HTML";
fs.writeFileSync(out, html, "utf8");
console.log("written bytes:", Buffer.byteLength(html, "utf8"));
console.log("path:", out);
