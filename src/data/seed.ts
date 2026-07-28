export interface MenuItem {
  key: string; label: string; icon: string
}

export const roleMenus: Record<string, MenuItem[]> = {
  dad: [
    { key: 'news', label: '今日新闻', icon: '📰' },
    { key: 'weather', label: '天气预报', icon: '🌤️' },
    { key: 'tasks', label: '家庭任务', icon: '🔧' },
    { key: 'tech', label: '数码资讯', icon: '💻' },
    { key: 'health', label: '健康档案', icon: '💙' }
  ],
  mom: [
    { key: 'oral-english', label: '英语口语', icon: '🗣️' },
    { key: 'finance', label: '理财知识', icon: '💰' },
    { key: 'news', label: '财经新闻', icon: '📈' },
    { key: 'fitness', label: '增肌计划', icon: '💪' },
    { key: 'meditation', label: '冥想空间', icon: '🧘' },
    { key: 'inspiration', label: '好物灵感', icon: '✨' },
    { key: 'beauty', label: '护肤日历', icon: '💄' }
  ],
  baby: [
    { key: 'menu', label: '每日菜单', icon: '🍽️' },
    { key: 'dressing', label: '穿衣指南', icon: '👕' },
    { key: 'english', label: '英语启蒙', icon: '🔤' },
    { key: 'idiom', label: '成语启蒙', icon: '📚' },
    { key: 'poetry', label: '古诗词', icon: '📜' },
    { key: 'math', label: '数学启蒙', icon: '🔢' },
    { key: 'sleep', label: '作息记录', icon: '😴' },
    { key: 'vaccine', label: '疫苗提醒', icon: '💉' },
    { key: 'album', label: '成长相册', icon: '📷' }
  ]
}

export const roleColors: Record<string, { bg: string; primary: string; light: string; label: string }> = {
  dad: { bg: '#F0F4F8', primary: '#3A6B8C', light: '#D0E4F2', label: '深蓝' },
  mom: { bg: '#FBF5F7', primary: '#C38D9E', light: '#F2DEE5', label: '莫兰迪粉' },
  baby: { bg: '#FFFAF2', primary: '#F0A040', light: '#FDE8C8', label: '明黄' }
}

export const roleLabels: Record<string, string> = { dad: '爸爸', mom: '妈妈', baby: '宝宝' }
export const roleIcons: Record<string, string> = { dad: '👨', mom: '👩', baby: '👶' }

// ===== 宝宝专区内容数据 =====

export const dailyMenu = {
  date: '2026-07-28',
  breakfast: { name: '南瓜小米粥 + 水煮蛋', note: '南瓜切小块与小米同煮30分钟' },
  lunch: { name: '三文鱼蔬菜烩饭', note: '三文鱼蒸熟去刺，搭配胡萝卜西兰花' },
  dinner: { name: '番茄牛肉面', note: '牛肉炖烂撕碎，番茄去皮煮汤' },
  snacks: ['酸奶 100ml', '苹果条', '小饼干 3片']
}

export const dressingGuide = {
  weather: { temp: 31, condition: '晴', icon: '☀️' },
  advice: '今日炎热，建议穿轻薄纯棉短袖+短裤，带遮阳帽。室内空调房备一件薄外套。'
}

export const englishCards = [
  { word: 'apple', phonetic: '/ˈæp.əl/', translation: '苹果', emoji: '🍎' },
  { word: 'dog', phonetic: '/dɒɡ/', translation: '狗', emoji: '🐕' },
  { word: 'cat', phonetic: '/kæt/', translation: '猫', emoji: '🐱' },
  { word: 'car', phonetic: '/kɑːr/', translation: '汽车', emoji: '🚗' },
  { word: 'ball', phonetic: '/bɔːl/', translation: '球', emoji: '⚽' },
  { word: 'milk', phonetic: '/mɪlk/', translation: '牛奶', emoji: '🥛' },
  { word: 'star', phonetic: '/stɑːr/', translation: '星星', emoji: '⭐' },
  { word: 'book', phonetic: '/bʊk/', translation: '书', emoji: '📖' }
]

export const idiomCards = [
  { idiom: '一心一意', pinyin: 'yī xīn yī yì', meaning: '心思专一，不分心' },
  { idiom: '三心二意', pinyin: 'sān xīn èr yì', meaning: '想东想西，不专注' },
  { idiom: '画龙点睛', pinyin: 'huà lóng diǎn jīng', meaning: '在关键处加上精彩一笔' },
  { idiom: '守株待兔', pinyin: 'shǒu zhū dài tù', meaning: '不主动努力，等待侥幸' }
]

export const poetryCards = [
  { title: '静夜思', author: '李白', content: '床前明月光，疑是地上霜。\n举头望明月，低头思故乡。' },
  { title: '春晓', author: '孟浩然', content: '春眠不觉晓，处处闻啼鸟。\n夜来风雨声，花落知多少。' },
  { title: '咏鹅', author: '骆宾王', content: '鹅鹅鹅，曲项向天歌。\n白毛浮绿水，红掌拨清波。' }
]

export const mathGames = [
  { title: '数一数', desc: '屏幕上出现不同数量的小动物，宝宝数一数有几只', age: '2-3岁', icon: '🐰' },
  { title: '比大小', desc: '两个数字比大小，选大的那个', age: '2-3岁', icon: '⚖️' },
  { title: '形状认知', desc: '认识圆形、方形、三角形', age: '2-3岁', icon: '🔺' }
]

export const vaccineSchedule = [
  { age: '2岁', vaccine: '乙脑减毒活疫苗（第2剂）', date: '待确认', done: false },
  { age: '2岁', vaccine: '甲肝灭活疫苗（第2剂）', date: '待确认', done: false },
  { age: '3岁', vaccine: 'A+C群流脑多糖疫苗（第1剂）', date: '待确认', done: false }
]

// ===== 爸爸专区 =====

export const dadNews = [
  { title: '央行下调LPR利率，房贷月供将减少', source: '财经网', time: '2小时前' },
  { title: '国产新能源汽车7月销量再创新高', source: '汽车之家', time: '4小时前' },
  { title: '巴黎奥运会中国队金牌数突破30枚', source: '新华社', time: '1小时前' }
]

export const familyTasks = [
  { text: '更换客厅空调滤网', done: false, category: '维修' },
  { text: '给车做保养', done: false, category: '汽车' },
  { text: '修理阳台晾衣架', done: false, category: '维修' },
  { text: '整理工具箱', done: false, category: '收纳' }
]

// ===== 妈妈专区 =====

export const oralScenes = [
  { id: 'restaurant', name: '餐厅点餐', icon: '🍽️', desc: '练习用英文点餐' },
  { id: 'hospital', name: '带娃就医', icon: '🏥', desc: '描述宝宝症状' },
  { id: 'office', name: '职场沟通', icon: '💼', desc: '会议与邮件场景' },
  { id: 'travel', name: '机场出行', icon: '✈️', desc: '值机与出入境' }
]

export const fitnessPlans = [
  { title: '上肢力量训练', duration: 15, kcal: 120, level: '中', icon: '🏋️' },
  { title: '臀腿塑形', duration: 20, kcal: 150, level: '中', icon: '🦵' },
  { title: '核心强化', duration: 10, kcal: 80, level: '高', icon: '🎯' },
  { title: '瑜伽拉伸', duration: 15, kcal: 50, level: '低', icon: '🧘' }
]

export const dailyQuote = {
  quote: 'The best way to predict the future is to create it.',
  translation: '预测未来的最好方式，就是去创造它。',
  author: 'Peter Drucker'
}

export const meditationGuides = [
  { title: '5分钟呼吸放松', duration: 5, icon: '🌬️', desc: '跟随引导进行深呼吸' },
  { title: '身体扫描冥想', duration: 10, icon: '🧘', desc: '从头到脚放松每一块肌肉' },
  { title: '感恩冥想', duration: 8, icon: '🙏', desc: '回忆今天值得感恩的三件事' }
]

export const financeTips = [
  { title: '指数基金定投策略', desc: '每月固定金额定投沪深300+中证500组合', icon: '📊' },
  { title: '家庭保险配置指南', desc: '重疾险+医疗险+意外险三件套怎么配', icon: '🛡️' },
  { title: '宝宝教育金规划', desc: '从出生开始每月存2000，18年后有多少', icon: '🎓' }
]
