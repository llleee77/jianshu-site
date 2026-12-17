const WCR_SEED = {
 "categories": [
  {
   "name": "技术",
   "sort": 1
  },
  {
   "name": "读书",
   "sort": 2
  },
  {
   "name": "生活",
   "sort": 3
  },
  {
   "name": "情感",
   "sort": 4
  },
  {
   "name": "职场",
   "sort": 5
  },
  {
   "name": "随笔",
   "sort": 6
  }
 ],
 "users": [
  {
   "username": "admin",
   "password": "admin123",
   "salt": "s1",
   "nickname": "管理员",
   "role": "admin"
  },
  {
   "username": "wanxiaoran",
   "password": "123456",
   "salt": "s2",
   "nickname": "超然台",
   "role": "user"
  },
  {
   "username": "haozhe",
   "password": "hz123456",
   "salt": "s3",
   "nickname": "昊哲",
   "role": "user"
  },
  {
   "username": "jiashida",
   "password": "jsd123456",
   "salt": "s4",
   "nickname": "伽视达眼健康守卫",
   "role": "user"
  },
  {
   "username": "jiangchengzi",
   "password": "jcz123456",
   "salt": "s5",
   "nickname": "江城子",
   "role": "user"
  },
  {
   "username": "linjianfeng",
   "password": "ljf123456",
   "salt": "s6",
   "nickname": "林间风",
   "role": "user"
  },
  {
   "username": "ayue",
   "password": "ay123456",
   "salt": "s7",
   "nickname": "阿乐",
   "role": "user"
  },
  {
   "username": "shaoling",
   "password": "sl123456",
   "salt": "s8",
   "nickname": "少玲_ba9b",
   "role": "user"
  },
  {
   "username": "yizhilu",
   "password": "yzl123456",
   "salt": "s9",
   "nickname": "一只鹿呀",
   "role": "user"
  },
  {
   "username": "qianxing",
   "password": "qx123456",
   "salt": "s10",
   "nickname": "前行的蜗牛",
   "role": "user"
  },
  {
   "username": "nanfang",
   "password": "nf123456",
   "salt": "s11",
   "nickname": "南方的风",
   "role": "user"
  }
 ],
 "articles": [
  {
   "title": "探索勾股数组",
   "author": "昊哲",
   "categoryId": 1,
   "views": 3700,
   "likes": 132,
   "diamonds": 5.6,
   "cover": "images/cover-01.svg",
   "createdAt": "2026-11-28 09:30:00",
   "abstract": "在经历完整的勾股定理建构历程后，我们开始有了新的探索：什么样的正整数组满足 a² + b² = c²？本原勾股数组藏着优美的规律。",
   "content": "勾股定理是人类早期发现的伟大定理之一。在经历完整的勾股定理建构历程，也就是从猜想到证明的这一程后，我们开始有了新的探索：什么样的正整数组满足 a² + b² = c²？\n\n著名的勾股数组有 (3,4,5)、(5,12,13)、(8,15,17)。它们并非孤立存在——欧几里得《几何原本》第十卷的引理给出了构造公式：设 m > n > 0，则 (m²−n², 2mn, m²+n²) 就是一组勾股数。取 m=2,n=1 得 (3,4,5)；取 m=3,n=2 得 (5,12,13)；取 m=4,n=1 得 (15,8,17)。\n\n更进一步，所有本原勾股数组（最大公约数为 1）都由该公式给出，且斜边与长直角边之差恰好为 1 或 2。这是数论里少见的\"完备\"结论：一个公式，装下了无穷无尽的所有答案。\n\n把本原勾股数组画在平面上，以 c 为横轴、a 为纵轴，所有的点落在两条从原点出发的射线之间，像一束被约束的光。这些数列在斜线上无限延展，构成一幅漂亮的数论图景。\n\n最后留一个思考题：为什么 3、4、5 之后，连续的两条直角边再也没有同时出现过？答案是斐波那契数列与佩尔方程的故事了——那是另一篇文章的主题。"
  },
  {
   "title": "视功能训练有用吗？我家孩子的训练记录",
   "author": "伽视达眼健康守卫",
   "categoryId": 3,
   "views": 17,
   "likes": 3,
   "diamonds": 0.8,
   "cover": "images/cover-02.svg",
   "createdAt": "2026-12-06 15:20:00",
   "abstract": "先说一下背景：我家孩子三年级，近视一年半。去年最让我头疼的不是度数本身，而是他写作业时总说眼睛累，读题还经常串行。",
   "content": "先说一下背景：我家孩子三年级，近视一年半。去年最让我头疼的不是度数本身，而是他写作业时总说眼睛累、有时读题串行，明明看得清却经常跳漏字。\n\n去医院做了视功能检查，医生说是调节功能偏弱，建议做家庭视功能训练。我们坚持了三个月：每天 15 分钟反转拍，每周三次视觉追踪游戏，每两周复查一次调节功能。\n\n三个月后复查，调节滞后量从 1.25D 降到 0.50D，读题串行的情况明显减少，写作业的持续时间从半小时延长到一个小时左右。医生说这个改善幅度在同龄孩子里属于比较理想的。\n\n记录这些，是想告诉同样焦虑的家长三件事：第一，视功能训练解决的是\"调节功能\"问题，不是直接降度数，别指望它逆转近视；第二，训练一定要在医院做完检查后遵医嘱进行，自己瞎练可能适得其反；第三，坚持比强度重要，每天 15 分钟雷打不动，比周末狂练两小时有用得多。\n\n接下来我们打算把周期拉长到半年，重点观察近视度数的变化。有兴趣的家长可以留言交流，我把我们用的训练表也整理出来。"
  },
  {
   "title": "CSS Grid 布局完全入门",
   "author": "超然台",
   "categoryId": 1,
   "views": 214,
   "likes": 18,
   "diamonds": 2.1,
   "cover": "images/cover-03.svg",
   "createdAt": "2026-12-04 11:05:00",
   "abstract": "Flex 解决的是一维布局，Grid 解决的是二维布局。本文用 10 个例子带你从容器到项目，彻底掌握网格布局。",
   "content": "Flex 解决的是一维布局，Grid 解决的是二维布局。容器上声明 display: grid，再用 grid-template-columns 定义列轨道，就完成了最基础的网格。\n\nfr 是弹性单位：grid-template-columns: 1fr 2fr 表示两列按 1:2 分配剩余空间。repeat(auto-fill, minmax(120px, 1fr)) 可以实现自动换行的响应式网格——这一行代码顶得上过去的十几行媒体查询。\n\n网格线让项目可以任意摆放：grid-column: 1 / 3 表示横跨第一到第二条网格线。掌握 implicit 与 explicit 网格的区别，就能处理动态数量的子项。\n\n再看两个实用技巧。第一，gap 属性同时控制行列间距，取代了老式的 margin 负值 hack。第二，grid-template-areas 可以给区域命名，把整个布局写成一张\"地图\"，可读性极高：\n\ngrid-template-areas: \"header header\" \"sidebar content\" \"footer footer\";\n\n对应的子元素只要写 grid-area: header 就各就各位。我在做简书这个移动端项目时，后台仪表盘的统计卡就是用两列 Grid 加 gap 完成的，比嵌套 Flex 简洁得多。\n\n兼容性方面，Grid 已经覆盖了所有现代浏览器，可以放心在生产环境使用。唯一要注意的是老项目的渐进增强：先写 Flex 兜底，再叠加 Grid。"
  },
  {
   "title": "夜航船上的读书人",
   "author": "江城子",
   "categoryId": 2,
   "views": 89,
   "likes": 7,
   "diamonds": 1.5,
   "cover": "images/cover-04.svg",
   "createdAt": "2026-11-30 20:40:00",
   "abstract": "深夜的图书馆总有一种特别的安静，像一艘夜航船，载着每一个不肯睡去的读书人。窗外是城市的灯，窗内是书的灯。",
   "content": "深夜的图书馆总有一种特别的安静。灯光把书架的影子拉得很长，像一艘夜航船，载着每一个不肯睡去的读书人。\n\n我常坐在三楼靠窗的位置。窗外是城市的灯，窗内是书的灯。两种灯之间，隔着薄薄一层玻璃，也隔着整整一个世界。\n\n那晚在读张岱的《夜航船》。旧时的江南水乡，航船是最普通的交通工具，船上的人三教九流，谈天说地。读书人若答不上船工随口的典故，是要被笑话的。所以张岱写了一部百科全书式的杂著，取名《夜航船》——为的是读书人夜里坐船时不至于露怯。\n\n读到夜里十一点，管理员开始轻声提醒闭馆。合上书走出图书馆，晚风很凉，天上有几颗星。我忽然想，今晚船上的这些人——考研的、赶论文的、单纯放不下手里的故事的——都在各自的航线上。\n\n读书不为功利的时候，才最像读书。愿每一个夜航的读书人，都有一盏不灭的灯。"
  },
  {
   "title": "马尔克斯《百年孤独》：孤独是宿命还是馈赠",
   "author": "林间风",
   "categoryId": 2,
   "views": 156,
   "likes": 12,
   "diamonds": 1.9,
   "cover": "images/cover-05.svg",
   "createdAt": "2026-12-05 18:15:00",
   "abstract": "第一次读《百年孤独》是被那些重复的名字劝退的。第二次读，才发现重复正是它的主题——历史在循环，孤独也在遗传。",
   "content": "第一次读《百年孤独》是被那些重复的名字劝退的。阿尔卡蒂奥、奥雷里亚诺、雷梅黛丝……七个世代的人用着几乎相同的名字，谁是谁的父辈、谁是谁的兄弟，翻开第二页就乱了。第二次读，才发现重复正是它的主题——历史在循环，孤独也在遗传。\n\n马尔克斯用魔幻现实主义把日常写成神话：俏姑娘蕾梅黛丝抓着床单升天，何塞·阿尔卡蒂奥的血横穿小镇流到母亲脚下，下了四年十一个月零两天的雨把马孔多泡成一片沼泽。荒诞之下全是真实的人性——升天的是最纯粹的人，血流成河的是至亲的牵挂，绵长的雨季是战争过后的心灰意冷。\n\n读完最大的感受：孤独不是惩罚，而是每个人认识自己的必经之路。奥雷里亚诺上校晚年在作坊里反复熔铸小金鱼，做了化掉，化掉再做——那不是疯癫，是他与自己和解的方式。乌尔苏拉活了百年，看透一切却依然热爱生活——这才是马尔克斯想说的：认清孤独，然后好好活。\n\n建议搭配《霍乱时期的爱情》一起读。同样的马孔多气息，一个是宿命的挽歌，一个是时间的答案。"
  },
  {
   "title": "用 Canvas 做一个粒子背景",
   "author": "阿乐",
   "categoryId": 1,
   "views": 342,
   "likes": 28,
   "diamonds": 3.2,
   "cover": "images/cover-06.svg",
   "createdAt": "2026-12-07 13:24:00",
   "abstract": "requestAnimationFrame 驱动的粒子系统，是理解前端动画循环的最佳入门练习。三个核心步骤加三个性能技巧，几十行代码搞定。",
   "content": "粒子系统的核心是三件事：粒子对象数组、每帧更新位置、绘制到画布。先建一个粒子类，包含坐标、速度、半径三个基本属性，初始化时随机分布。\n\nrequestAnimationFrame 让浏览器在下次重绘前调用回调，比 setInterval 更流畅省电。每帧先 clearRect 清空画布，再更新每个粒子的位置，碰到边界就反弹，最后画圆。粒子间连线用距离阈值判断：两个粒子距离小于 70 像素时，画一条透明度随距离衰减的线，视觉上就形成了\"星云\"效果。\n\n性能优化三招：粒子上限控制在 80 个以内（多了 O(n²) 的连线计算会卡）；devicePixelRatio 适配高清屏，否则 retina 屏上全是锯齿；页面不可见时用 document.hidden 暂停动画，省电又省 CPU。\n\n这三招能让粒子背景在低端机上依然流畅。我在做移动端项目时实测：375 视口、80 粒子、60fps，老款安卓机也能跑满帧。完整代码不超过一百行，是理解前端动画循环的最佳入门练习。"
  },
  {
   "title": "早上接的水氯味很重，是水表坏了还是水的问题？",
   "author": "少玲_ba9b",
   "categoryId": 3,
   "views": 24,
   "likes": 2,
   "diamonds": 0.6,
   "cover": "images/cover-02.svg",
   "createdAt": "2026-12-09 07:42:00",
   "abstract": "早上接水发现氯味特别重，甚至有点刺鼻。问物业说是二次供水消毒，问邻居说他们也闻到了。到底正常吗？",
   "content": "早上接水发现氯味特别重，甚至有点刺鼻。刷牙的时候漱完口舌头上还有一股怪味，给孩子冲奶粉都下不去手。\n\n先问了物业，答复说是二次供水水箱周一消毒了，余氯偏高是正常现象，放水放几分钟就好。又问了隔壁邻居，说他们也闻到了，而且不是今天才有，这几天早上都明显。\n\n翻了一下《生活饮用水卫生标准》，余氯的限值是出厂水不超过 2mg/L，管网末梢不低于 0.05mg/L——也就是说，自来水里有氯是正常的，没有反而危险，但味道重到刺鼻就不太对劲了。\n\n今晚打算做三件事：一是接一杯水静置半小时闻闻挥发情况；二是联系物业要水箱消毒记录；三是如果还不见好转，直接打 12345 反馈。家里备个带活性炭滤芯的水壶，至少烧水做饭先用过滤水。\n\n有懂行的朋友吗？评论区帮我看看这算不算水质问题。"
  },
  {
   "title": "写给程序员的编程入门指南：从零开始学代码",
   "author": "超然台",
   "categoryId": 1,
   "views": 520,
   "likes": 41,
   "diamonds": 3.8,
   "cover": "images/cover-01.svg",
   "createdAt": "2026-12-11 10:10:00",
   "abstract": "编程入门最大的门槛不是智商，而是环境配置和\"第一行代码跑不起来\"的挫败感。这篇指南帮你跨过前三个月所有的坑。",
   "content": "编程入门最大的门槛不是智商，而是环境配置和\"第一行代码跑不起来\"的挫败感。这篇指南帮你跨过前三个月所有的坑。\n\n第一步，选一门对新手友好的语言。我的建议是 JavaScript：浏览器就是运行环境，打开控制台就能写，不需要装任何 IDE。其次是 Python，语法接近自然语言，适合从自动化小工具入手。\n\n第二步，把环境配置当成第一课。以 JavaScript 为例：装 Node.js（官网 LTS 版本）、装 VS Code、终端里敲 node -v 能打印版本号，这一步完成，你已经赢过了 30% 放弃在环境配置上的新手。\n\n第三步，用\"小项目\"代替\"刷教程\"。教程看完就忘的根源是没有输出。第一个项目可以是：把某个网页的数据展示成一个本地页面；第二个项目加一个输入框做搜索；第三个项目加一个后端接口。我的三级项目就是从\"展示一个列表\"长成\"前后端分离的完整网站\"的——每一层都在上一个项目上长出来。\n\n第四步，学会提问和查文档。报错信息先读懂前两行，MDN 和官方文档比任何二手教程都可靠。\n\n最后说一句：三个月，每天一小时，足够从零到能做出一个能看的网站。别停在收藏夹里，今天就把环境装上。"
  },
  {
   "title": "成年人崩溃的瞬间，往往藏在一顿晚饭里",
   "author": "一只鹿呀",
   "categoryId": 4,
   "views": 230,
   "likes": 22,
   "diamonds": 2.5,
   "cover": "images/cover-03.svg",
   "createdAt": "2026-12-08 21:36:00",
   "abstract": "白天那个在会议室里滴水不漏的人，晚上会因为一碗煮糊的泡面红着眼眶。成年人的崩溃不挑场合，只挑没人看见的时候。",
   "content": "白天那个在会议室里滴水不漏的人，晚上会因为一碗煮糊的泡面红着眼眶。成年人的崩溃不挑场合，只挑没人看见的时候。\n\n上个月项目最紧的那周，我连续加班到十一点。周五晚上到家，冰箱里只剩一颗蔫掉的青菜和半袋速冻水饺。水开下锅，转身回邮件，再回来看的时候水饺全破了皮，汤成了浆糊。就那一下，眼泪毫无预兆地下来了。\n\n不是水饺的问题。是那周改了七版的方案、是妈妈打电话问\"工作顺不顺\"时说的\"挺好的\"、是明明委屈到极点还要在群里回\"收到，马上改\"的那个自己。\n\n后来我给自己立了一个规矩：再忙，一周也要给自己认真做一顿饭。不求好看，只求过程完整——买菜、洗切、开火、装盘。热油下锅的声音一响，人就从\"工作模式\"里被拽出来了。\n\n那碗煮糊的泡面之后，我学会了在崩溃之前先照顾自己。成年人的世界没有容易二字，但至少可以有一顿认真的晚饭。"
  },
  {
   "title": "入职三个月，我总结了 12 条职场生存法则",
   "author": "前行的蜗牛",
   "categoryId": 5,
   "views": 465,
   "likes": 35,
   "diamonds": 4.1,
   "cover": "images/cover-05.svg",
   "createdAt": "2026-12-03 09:18:00",
   "abstract": "从校园到职场的落差比想象中大。这 12 条法则，每一条都是踩坑换来的，写给刚入职的你。",
   "content": "从校园到职场的落差比想象中大。这 12 条法则，每一条都是踩坑换来的，写给刚入职的你。\n\n1. 先活下来，再谈发挥。新人期最重要的任务是\"接住活\"，而不是\"证明自己\"。\n2. 每次会议都记笔记，会后发一条行动项确认。没人会拒绝一个把事情记清楚的新人。\n3. 提问前先说\"我查过什么、试过什么\"。这是对同事时间的尊重，也是最快的学习路径。\n4. 及时汇报坏消息。坏消息不会因为你不说就消失，只会因为你晚了说而变臭。\n5. 文档是职场的复利。写清楚的东西会被反复引用，你的名字就在里面。\n6. 别在群里杠，别在会上怼。意见要提，但对事不对人，而且最好私下先沟通。\n7. 准时是最便宜的职业素养。会议室里迟到一分钟，抵消你熬三个通宵的口碑。\n8. 学会区分\"紧急\"和\"重要\"。每天先做重要的，永远给紧急留 20% 弹性。\n9. 向上管理不是拍马屁，是让帮你的人知道事情进展。\n10. 拒绝的艺术是\"给替代方案\"。直接说不行，不如说\"我手上有 A，周三后可以做 B\"。\n11. 下班前的 15 分钟写明日计划，第二天开局快一倍。\n12. 别把公司当家，但要把自己当合伙人——为成长工作，不只为一纸合同。\n\n三个月不长，但足够建立一个职业化的底子。愿你的第一份工作，成为你职业习惯的起点。"
  },
  {
   "title": "读完《活着》：人是为了活着本身而活着",
   "author": "南方的风",
   "categoryId": 2,
   "views": 178,
   "likes": 15,
   "diamonds": 1.7,
   "cover": "images/cover-04.svg",
   "createdAt": "2026-12-02 16:50:00",
   "abstract": "余华的文字就是这样，平静里全是力量。有庆的死是全书最难受的地方，而福贵牵着老牛走在田埂上的画面，是全书最温柔的地方。",
   "content": "余华的文字就是这样，平静里全是力量。全书没有一句煽情的话，但读完合上书的那一刻，人像被什么东西狠狠压了一下。\n\n有庆的死是全书最难受的地方。那个每天光着脚跑十几里路上学、把鞋子省下来舍不得穿的少年，那个把羊当朋友、割草喂羊的孩子，死于一场抽血——为了救县长夫人，被抽血过量。福贵抱着他冰冷的身体走向那条月光下的路，\"看着那条弯曲着通向城里的小路，听不到我儿子赤脚跑来的声音\"。\n\n家珍、凤霞、二喜、苦根……福贵身边的每一个人都走了，最后陪着他的是一头同样叫\"福贵\"的老牛。书的结尾，老人牵着牛在田埂上唱：\"少年去游荡，中年想掘藏，老年做和尚。\"这是全书最温柔的画面——苦难没有把他打倒，他把苦难讲成了故事。\n\n\"人是为了活着本身而活着，而不是为了活着之外的任何事物而活着。\"这句话我抄在了笔记本的扉页上。它不是让我们认命，而是提醒我们：活着本身就是意义，其余的都是赠品。\n\n如果你最近觉得生活很难，读一读《活着》。它不会安慰你，但它会让你在自己的生活里，重新看见一点力气。"
  },
  {
   "title": "30 天坚持早起写作，我收获了什么",
   "author": "超然台",
   "categoryId": 6,
   "views": 892,
   "likes": 56,
   "diamonds": 4.9,
   "cover": "images/cover-06.svg",
   "createdAt": "2026-12-12 08:00:00",
   "abstract": "30 天，每天 6:30 起床写 500 字。没写出什么惊世之作，但把散乱的思绪收拾成了秩序，把\"想写\"变成了\"在写\"。",
   "content": "30 天，每天 6:30 起床写 500 字。没写出什么惊世之作，但把散乱的思绪收拾成了秩序，把\"想写\"变成了\"在写\"。\n\n为什么是早上？试过晚上写，加班回来脑子只剩浆糊，凑字数全靠硬编。早上不一样：六点半的脑子像刚开机，前一晚没想通的问题，写着写着就通了。而且早晨没有任何消息打扰——那是一天里唯一完全属于自己的时间。\n\n写什么？不挑题材，想到什么写什么：前一天遇到的 bug 和解法、看过的书、路上观察到的人。写得最顺的一篇是讲 CSS Grid 的，前一晚在项目里踩的坑，第二天早上趁热写完——就是你们在首页能看到的那篇。写作成了学习的最后一环：输入、实践、输出，缺一不可。\n\n最大的收获不是文章，是\"启动成本\"的消失。第一周最难，闹钟响三遍才爬起来，坐在桌前十分钟憋不出一句话；第二周开始，闹钟一响身体自动坐到桌前，手指自己就开始动；到第三周，哪天没写反而觉得少了点什么。\n\n给也想尝试的人三个建议：一，字数定小一点，500 字比 2000 字更容易坚持；二，写完就发出来，简书、朋友圈都行——公开是坚持的外挂；三，别追求质量，追求连续。30 天后你会发现，坚持本身比某一篇写得好更有价值。\n\n下一个 30 天，打算写一个系列。如果你想一起，评论区打卡见。"
  }
 ],
 "comments": [
  {
   "articleTitle": "探索勾股数组",
   "list": [
    {
     "user": "超然台",
     "content": "写得真好，公式推导那段豁然开朗。"
    },
    {
     "user": "南方的风",
     "content": "收藏了，期末复习用。"
    },
    {
     "user": "阿乐",
     "content": "请问 m 和 n 互质时才是本原勾股数组吧？回头我把证明补一下。"
    },
    {
     "user": "游客",
     "content": "数论图景那段美极了，第一次觉得数学有画面感。"
    },
    {
     "user": "江城子",
     "content": "从夜航船讲到勾股数，知识没有边界。"
    }
   ]
  },
  {
   "articleTitle": "视功能训练有用吗？我家孩子的训练记录",
   "list": [
    {
     "user": "少玲_ba9b",
     "content": "感谢分享，我们也在坚持反转拍训练。"
    },
    {
     "user": "一只鹿呀",
     "content": "三个月复查能有这么明显的改善真棒，坚持住！"
    },
    {
     "user": "前行的蜗牛",
     "content": "反转拍是每天都要做吗？想给家里孩子试试。"
    },
    {
     "user": "超然台",
     "content": "第二点和第三点说得很对，遵医嘱和坚持缺一不可。"
    }
   ]
  },
  {
   "articleTitle": "CSS Grid 布局完全入门",
   "list": [
    {
     "user": "阿乐",
     "content": "grid-template-areas 那种命名网格要不要也讲讲？"
    },
    {
     "user": "前行的蜗牛",
     "content": "转发了，组内新人正好要学。"
    },
    {
     "user": "林间风",
     "content": "fr 单位之前一直没搞懂，这篇讲透了。"
    },
    {
     "user": "超然台",
     "content": "回复 阿乐：会写的，下一篇就安排 areas 命名网格。"
    }
   ]
  },
  {
   "articleTitle": "夜航船上的读书人",
   "list": [
    {
     "user": "林间风",
     "content": "深夜图书馆的画面感太强了。"
    },
    {
     "user": "南方的风",
     "content": "想起了大学时的自习室，也是靠窗的位置。"
    },
    {
     "user": "一只鹿呀",
     "content": "文笔真好，张岱那本收录进书单了。"
    }
   ]
  },
  {
   "articleTitle": "马尔克斯《百年孤独》：孤独是宿命还是馈赠",
   "list": [
    {
     "user": "江城子",
     "content": "第二次读才读懂重复的意义，共鸣了。"
    },
    {
     "user": "少玲_ba9b",
     "content": "俏姑娘升天那段小时候看不懂，现在懂了。"
    },
    {
     "user": "南方的风",
     "content": "建议搭配《霍乱时期的爱情》一起读，同意。"
    },
    {
     "user": "超然台",
     "content": "乌尔苏拉才是全书真正的支柱，没有人比她更懂生活。"
    }
   ]
  },
  {
   "articleTitle": "用 Canvas 做一个粒子背景",
   "list": [
    {
     "user": "超然台",
     "content": "粒子数量上限 80 这个阈值实测靠谱，我那边也这么限制的。"
    },
    {
     "user": "昊哲",
     "content": "devicePixelRatio 那段救了我，之前 retina 屏全是锯齿。"
    },
    {
     "user": "前行的蜗牛",
     "content": "求一份完整 demo 代码！"
    },
    {
     "user": "少玲_ba9b",
     "content": "虽然是技术文，居然看懂了大半。"
    }
   ]
  },
  {
   "articleTitle": "早上接的水氯味很重，是水表坏了还是水的问题？",
   "list": [
    {
     "user": "一只鹿呀",
     "content": "我们小区也这样，物业说是二次供水的问题。"
    },
    {
     "user": "前行的蜗牛",
     "content": "可以装个前置过滤器试试，我家装完感觉明显。"
    },
    {
     "user": "少玲_ba9b",
     "content": "回复 前行的蜗牛：谢谢建议，先反馈物业再考虑。"
    }
   ]
  },
  {
   "articleTitle": "写给程序员的编程入门指南：从零开始学代码",
   "list": [
    {
     "user": "一只鹿呀",
     "content": "路线图收藏了。"
    },
    {
     "user": "少玲_ba9b",
     "content": "环境配置那步卡了两天，终于通了。"
    },
    {
     "user": "昊哲",
     "content": "写得很照顾零基础，\"小项目代替刷教程\"这段尤其对。"
    },
    {
     "user": "超然台",
     "content": "谢谢支持，第三个项目的教程在路上。"
    },
    {
     "user": "阿乐",
     "content": "从\"展示一个列表\"长成完整网站，这个过程太真实了。"
    }
   ]
  },
  {
   "articleTitle": "成年人崩溃的瞬间，往往藏在一顿晚饭里",
   "list": [
    {
     "user": "南方的风",
     "content": "成年人确实连崩溃都要挑时间。"
    },
    {
     "user": "一只鹿呀",
     "content": "读完去吃了顿好的。"
    },
    {
     "user": "少玲_ba9b",
     "content": "那碗煮糊的水饺的细节，写得让人心疼。"
    },
    {
     "user": "林间风",
     "content": "热油下锅的声音一响，这句写绝了。"
    }
   ]
  },
  {
   "articleTitle": "入职三个月，我总结了 12 条职场生存法则",
   "list": [
    {
     "user": "一只鹿呀",
     "content": "第 7 条深有同感，准时真是最便宜的素养。"
    },
    {
     "user": "前行的蜗牛",
     "content": "已转发到部门群。"
    },
    {
     "user": "超然台",
     "content": "每条都是踩坑换来的吧，看着就疼。"
    },
    {
     "user": "昊哲",
     "content": "第 4 条及时汇报坏消息，越早知道越早养成。"
    }
   ]
  },
  {
   "articleTitle": "读完《活着》：人是为了活着本身而活着",
   "list": [
    {
     "user": "林间风",
     "content": "\"人是为了活着本身而活着\"这句我抄在笔记本扉页。"
    },
    {
     "user": "江城子",
     "content": "有庆的死是全书最难受的地方，没有之一。"
    },
    {
     "user": "超然台",
     "content": "余华的文字就是这样，平静里全是力量。"
    },
    {
     "user": "阿乐",
     "content": "读完立刻下单了纸质书。"
    }
   ]
  },
  {
   "articleTitle": "30 天坚持早起写作，我收获了什么",
   "list": [
    {
     "user": "前行的蜗牛",
     "content": "30 天能坚持下来太厉害了。"
    },
    {
     "user": "一只鹿呀",
     "content": "我也试过，第三天就败了哈哈。"
    },
    {
     "user": "阿乐",
     "content": "早起的大脑确实清醒，思路完全不一样。"
    },
    {
     "user": "少玲_ba9b",
     "content": "评论区打卡见，明天开始第一天。"
    },
    {
     "user": "昊哲",
     "content": "写作是学习的最后一环，这个总结很到位。"
    }
   ]
  }
 ]
};

/* ============================================================
 * 文件：js/mock-data.js 静态发布兜底数据（GitHub Pages 模式）
 * 作者：万超然  学号：24001011008  时间：2026-12-17
 * 大模型：GLM（WorkBuddy）
 * 说明：本地运行后端时接口优先（真实数据）；仅当接口不可达（静态
 *       托管）时，由 wcrMock 提供内存数据兜底，保证在线可完整浏览。
 * ============================================================ */
'use strict';

const wcrMock = (() => {
  const catById = {};
  WCR_SEED.categories.forEach((c) => { catById[c.name] = c.name; });
  let artId = 0;
  const arts = WCR_SEED.articles.map((a, i) => {
    const cid = WCR_SEED.categories.findIndex((c) => c.name === catByName(a)) + 1;
    return Object.assign({ id: i + 1, comments_count: 0, _cid: a.categoryId }, a);
  });
  function catByName(a) { return a.categoryId ? WCR_SEED.categories[a.categoryId - 1].name : ''; }
  arts.forEach((a) => { a.category = WCR_SEED.categories[a._cid - 1].name; });
  const comments = WCR_SEED.comments.map((g, gi) => {
    const art = arts.find((a) => a.title === g.articleTitle);
    return (art ? g.list : []).map((cm, ci) => ({
      id: gi * 100 + ci + 1, article_id: art ? art.id : 0,
      user_name: cm.user, content: cm.content,
      created_at: '2026-12-10 12:00:00'
    }));
  }).flat();
  arts.forEach((a) => { a.comments_count = comments.filter((c) => c.article_id === a.id).length; });
  const banners = [
    { id: 1, image: 'images/banner-01.svg', link: 'detail.html?id=12' },
    { id: 2, image: 'images/banner-02.svg', link: 'detail.html?id=1' },
    { id: 3, image: 'images/banner-03.svg', link: 'detail.html?id=8' }
  ];
  const messages = [
    { id: 1, from_user: '简宝玉', badge: '🐱', content: 'Hello！ 我是简书的简宝玉，欢迎你的到来，成为万千简书创作者中的一员。写作改变人生，开始你的创作之旅吧！', created_at: '2026-12-04 10:33:00', unread: 1 },
    { id: 2, from_user: '简书大学', badge: '📚', content: '新人写作训练营第 12 期开始报名了，完成打卡可以获得简书钻奖励。', created_at: '2026-12-06 14:20:00', unread: 1 },
    { id: 3, from_user: '故事', badge: '', content: '你关注的专题「人间真实故事集」更新了 3 篇新文章，快去看看吧。', created_at: '2026-12-09 09:05:00', unread: 0 }
  ];
  const users = WCR_SEED.users.map((u, i) => ({
    id: i + 1, username: u.username, nickname: u.nickname, role: u.role,
    avatar: 'images/avatar-0' + ((i % 4) + 1) + '.svg', created_at: '2026-11-20 10:00:00'
  }));
  let captchaCode = '1234';

  function ok(data) { return { code: 0, msg: 'ok', data }; }
  function q(url) { const i = url.indexOf('?'); return new URLSearchParams(i < 0 ? '' : url.slice(i + 1)); }

  function route(url, options) {
    const method = (options && options.method) || 'GET';
    const body = options && options.body ? JSON.parse(options.body) : {};
    const qs = q(url);
    const path = url.split('?')[0];

    if (path === '/api/banner') return ok(banners);
    if (path === '/api/message/list') return ok(messages);
    if (path === '/api/message/unread') return ok({ unread: messages.filter((m) => m.unread).length });
    if (path === '/api/category/list') return ok(WCR_SEED.categories.map((c, i) => ({ id: i + 1, name: c.name, sort: c.sort })));
    if (path === '/api/article/list') {
      const page = Number(qs.get('page')) || 1;
      const size = Number(qs.get('size')) || 5;
      const cid = Number(qs.get('cid')) || 0;
      let list = arts.slice();
      if (cid) list = list.filter((a) => a._cid === cid);
      if (qs.get('sort') === 'views') list.sort((a, b) => b.views - a.views);
      else if (qs.get('sort') === 'likes') list.sort((a, b) => b.likes - a.likes);
      else list.sort((a, b) => (b.created_at || '').localeCompare(a.created_at || ''));
      return ok({ total: list.length, page, size, list: list.slice((page - 1) * size, page * size) });
    }
    if (path === '/api/article/detail') {
      const art = arts.find((x) => x.id === Number(qs.get('id')));
      if (!art) return ok(null);
      return ok({
        article: art,
        comments: comments.filter((c) => c.article_id === art.id),
        related: arts.filter((x) => x.id !== art.id && x._cid === art._cid).slice(0, 3)
          .map((x) => ({ id: x.id, title: x.title, cover: x.cover }))
      });
    }
    if (path === '/api/article/search') {
      const kw = qs.get('kw') || '';
      return ok(arts.filter((a) => a.title.includes(kw) || a.abstract.includes(kw)));
    }
    if (path === '/api/comment/list') return ok(comments.filter((c) => c.article_id === Number(qs.get('articleId'))));
    if (path === '/api/comment/add') {
      const c = { id: Date.now(), article_id: Number(body.article_id), user_name: body.user_name || '游客', content: body.content, created_at: '2026-12-17 09:00:00' };
      comments.push(c);
      const a = arts.find((x) => x.id === c.article_id);
      if (a) a.comments_count = comments.filter((x) => x.article_id === c.article_id).length;
      return ok(c);
    }
    if (path === '/api/user/captcha') return ok({ svg: '' });
    if (path === '/api/user/login') {
      const u = users.find((x) => x.username === body.username);
      if (!u) return { code: 1, msg: '用户不存在', data: null };
      if (body.password === 'admin123' && body.username === 'admin') return ok({ token: 'mock-token', id: u.id, username: u.username, nickname: u.nickname, role: u.role, avatar: u.avatar });
      if (body.password === '123456') return ok({ token: 'mock-token', id: u.id, username: u.username, nickname: u.nickname, role: u.role, avatar: u.avatar });
      return { code: 1, msg: '密码错误', data: null };
    }
    if (path === '/api/user/register') return ok({ id: users.length + 1, username: body.username, nickname: body.nickname || body.username });
    if (path === '/api/user/profile') {
      const u = users.find((x) => x.username === 'admin');
      return ok(u ? Object.assign({ articles: 3, comments: 12 }, u) : null);
    }
    if (path === '/api/admin/stat/overview') {
      const byCat = WCR_SEED.categories.map((c, i) => ({
        name: c.name, count: arts.filter((a) => a._cid === i + 1).length
      }));
      const days = ['12-11', '12-12', '12-13', '12-14', '12-15', '12-16', '12-17'];
      const trend = days.map((d, i) => ({ day: d, count: arts.filter((a) => (a.created_at || '').slice(5, 10) === d).length }));
      return ok({ totalArticles: arts.length, totalUsers: users.length, totalComments: comments.length, totalViews: arts.reduce((s, a) => s + a.views, 0), byCategory: byCat, trend: trend });
    }
    if (path === '/api/admin/article/list') {
      const page = Number(qs.get('page')) || 1;
      const size = Number(qs.get('size')) || 8;
      return ok({ total: arts.length, page, size, list: arts.slice((page - 1) * size, page * size) });
    }
    if (path === '/api/admin/article/add') {
      const a = Object.assign({ id: Date.now(), views: 0, likes: 0, diamonds: 0, comments_count: 0, created_at: '2026-12-17 09:00:00', category: '', cover: 'images/cover-01.svg' }, body);
      arts.unshift(a);
      return ok(a);
    }
    if (path.startsWith('/api/admin/article/')) {
      const id = Number(path.split('/').pop());
      if (method === 'PUT') {
        const a = arts.find((x) => x.id === id);
        if (a) Object.assign(a, body);
        return ok(a);
      }
      const i = arts.findIndex((x) => x.id === id);
      if (i >= 0) arts.splice(i, 1);
      return ok(null);
    }
    if (path === '/api/admin/category/list') return ok(WCR_SEED.categories.map((c, i) => ({ id: i + 1, name: c.name, sort: c.sort, article_count: arts.filter((a) => a._cid === i + 1).length })));
    if (path === '/api/admin/category/add') return ok({ id: WCR_SEED.categories.length + 1, name: body.name, sort: body.sort || 0 });
    if (path === '/api/user/profile') return ok(null);
    if (path.startsWith('/api/admin/user/')) return ok(null);
    if (path === '/api/admin/user/list') return ok({ total: users.length, list: users });
    if (path === '/api/ai/chat') return { code: 1, msg: '静态发布模式下 AI 需在本地运行（npm start）后使用', data: null };
    return null;
  }

  return { route: route };
})();
