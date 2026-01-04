// 上海话学习数据
export interface Vocabulary {
  id: string
  shanghai: string
  mandarin: string
  pinyin: string
  category: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  audio?: string
  example?: {
    shanghai: string
    mandarin: string
  }
}

export interface Dialogue {
  id: string
  title: string
  category: string
  lines: Array<{
    speaker: string
    shanghai: string
    mandarin: string
  }>
}

// 基础词汇
export const vocabulary: Vocabulary[] = [
  // 问候
  { id: '1', shanghai: '侬好', mandarin: '你好', pinyin: 'nong hao', category: '问候', difficulty: 'beginner' },
  { id: '2', shanghai: '早', mandarin: '早上好', pinyin: 'zao', category: '问候', difficulty: 'beginner' },
  { id: '3', shanghai: '晏歇会', mandarin: '一会儿见', pinyin: 'ae xio huae', category: '问候', difficulty: 'beginner' },
  { id: '4', shanghai: '再会', mandarin: '再见', pinyin: 'za huae', category: '问候', difficulty: 'beginner' },

  // 常用词
  { id: '5', shanghai: '谢谢', mandarin: '谢谢', pinyin: 'jia jia', category: '常用', difficulty: 'beginner' },
  { id: '6', shanghai: '对唔住', mandarin: '对不起', pinyin: 'dae m zy', category: '常用', difficulty: 'beginner' },
  { id: '7', shanghai: '勿要紧', mandarin: '没关系', pinyin: 'vae yao jin', category: '常用', difficulty: 'beginner' },
  { id: '8', shanghai: '好个', mandarin: '好的', pinyin: 'hao ge', category: '常用', difficulty: 'beginner' },

  // 代词
  { id: '9', shanghai: '我', mandarin: '我', pinyin: 'ngu', category: '代词', difficulty: 'beginner' },
  { id: '10', shanghai: '侬', mandarin: '你', pinyin: 'nong', category: '代词', difficulty: 'beginner' },
  { id: '11', shanghai: '伊', mandarin: '他/她', pinyin: 'yi', category: '代词', difficulty: 'beginner' },
  { id: '12', shanghai: '阿拉', mandarin: '我们', pinyin: 'a la', category: '代词', difficulty: 'beginner' },
  { id: '13', shanghai: '㑚', mandarin: '你们', pinyin: 'na', category: '代词', difficulty: 'intermediate' },
  { id: '14', shanghai: '伊拉', mandarin: '他们', pinyin: 'yi la', category: '代词', difficulty: 'beginner' },

  // 时间
  { id: '15', shanghai: '今朝', mandarin: '今天', pinyin: 'jin zao', category: '时间', difficulty: 'beginner' },
  { id: '16', shanghai: '明朝', mandarin: '明天', pinyin: 'men zao', category: '时间', difficulty: 'beginner' },
  { id: '17', shanghai: '昨日子', mandarin: '昨天', pinyin: 'zoh nin zy', category: '时间', difficulty: 'beginner' },
  { id: '18', shanghai: '上半日', mandarin: '上午', pinyin: 'zang boe nyih', category: '时间', difficulty: 'intermediate' },
  { id: '19', shanghai: '下半日', mandarin: '下午', pinyin: 'ho boe nyih', category: '时间', difficulty: 'intermediate' },

  // 数字
  { id: '20', shanghai: '一', mandarin: '一', pinyin: 'yh', category: '数字', difficulty: 'beginner' },
  { id: '21', shanghai: '两', mandarin: '二', pinyin: 'lian', category: '数字', difficulty: 'beginner' },
  { id: '22', shanghai: '三', mandarin: '三', pinyin: 'ae', category: '数字', difficulty: 'beginner' },
  { id: '23', shanghai: '四', mandarin: '四', pinyin: 'sy', category: '数字', difficulty: 'beginner' },
  { id: '24', shanghai: '五', mandarin: '五', pinyin: 'ng', category: '数字', difficulty: 'beginner' },
  { id: '25', shanghai: '六', mandarin: '六', pinyin: 'loh', category: '数字', difficulty: 'beginner' },
  { id: '26', shanghai: '七', mandarin: '七', pinyin: 'tshih', category: '数字', difficulty: 'beginner' },
  { id: '27', shanghai: '八', mandarin: '八', pinyin: 'pah', category: '数字', difficulty: 'beginner' },
  { id: '28', shanghai: '九', mandarin: '九', pinyin: 'ciu', category: '数字', difficulty: 'beginner' },
  { id: '29', shanghai: '十', mandarin: '十', pinyin: 'zeh', category: '数字', difficulty: 'beginner' },

  // 动词
  { id: '30', shanghai: '吃', mandarin: '吃', pinyin: 'qyk', category: '动词', difficulty: 'beginner' },
  { id: '31', shanghai: '睏觉', mandarin: '睡觉', pinyin: 'kun gao', category: '动词', difficulty: 'beginner' },
  { id: '32', shanghai: '去', mandarin: '去', pinyin: 'qi', category: '动词', difficulty: 'beginner' },
  { id: '33', shanghai: '来', mandarin: '来', pinyin: 'le', category: '动词', difficulty: 'beginner' },
  { id: '34', shanghai: '讲', mandarin: '说', pinyin: 'kang', category: '动词', difficulty: 'beginner' },
  { id: '35', shanghai: '听', mandarin: '听', pinyin: 'thin', category: '动词', difficulty: 'beginner' },
  { id: '36', shanghai: '看', mandarin: '看', pinyin: 'khoae', category: '动词', difficulty: 'beginner' },
  { id: '37', shanghai: '做', mandarin: '做', pinyin: 'tso', category: '动词', difficulty: 'beginner' },

  // 形容词
  { id: '38', shanghai: '好', mandarin: '好', pinyin: 'hao', category: '形容词', difficulty: 'beginner' },
  { id: '39', shanghai: '大', mandarin: '大', pinyin: 'du', category: '形容词', difficulty: 'beginner' },
  { id: '40', shanghai: '小', mandarin: '小', pinyin: 'xiao', category: '形容词', difficulty: 'beginner' },
  { id: '41', shanghai: '快', mandarin: '快', pinyin: 'kua', category: '形容词', difficulty: 'beginner' },
  { id: '42', shanghai: '慢', mandarin: '慢', pinyin: 'mae', category: '形容词', difficulty: 'beginner' },
  { id: '43', shanghai: '开心', mandarin: '开心', pinyin: 'kae xin', category: '形容词', difficulty: 'beginner' },

  // 家庭
  { id: '44', shanghai: '爷叔', mandarin: '叔叔/伯父', pinyin: 'ya soh', category: '家庭', difficulty: 'intermediate' },
  { id: '45', shanghai: '阿嫂', mandarin: '嫂子', pinyin: 'a sao', category: '家庭', difficulty: 'intermediate' },
  { id: '46', shanghai: '娘舅', mandarin: '舅舅', pinyin: 'nyan jiu', category: '家庭', difficulty: 'intermediate' },
  { id: '47', shanghai: '阿婆', mandarin: '奶奶/外婆', pinyin: 'a bu', category: '家庭', difficulty: 'beginner' },

  // 食物
  { id: '48', shanghai: '小笼包', mandarin: '小笼包', pinyin: 'xiao long bao', category: '食物', difficulty: 'beginner' },
  { id: '49', shanghai: '生煎', mandarin: '生煎包', pinyin: 'san ji', category: '食物', difficulty: 'beginner' },
  { id: '50', shanghai: '大饼', mandarin: '大饼', pinyin: 'du bin', category: '食物', difficulty: 'beginner' },
  { id: '51', shanghai: '油条', mandarin: '油条', pinyin: 'yiu diao', category: '食物', difficulty: 'beginner' },
  { id: '52', shanghai: '豆浆', mandarin: '豆浆', pinyin: 'tae zang', category: '食物', difficulty: 'beginner' },

  // 特有词汇
  { id: '53', shanghai: '噱头', mandarin: '花招、有趣的事', pinyin: 'xhao deu', category: '特有', difficulty: 'advanced', example: { shanghai: '迭个噱头蛮好个。', mandarin: '这个花招很好。' } },
  { id: '54', shanghai: '大兴', mandarin: '假的、不正宗', pinyin: 'du xin', category: '特有', difficulty: 'advanced', example: { shanghai: '搿个是大兴个。', mandarin: '这个是假的。' } },
  { id: '55', shanghai: '捣浆糊', mandarin: '敷衍了事、混日子', pinyin: 'dao jiang wu', category: '特有', difficulty: 'advanced' },
  { id: '56', shanghai: '扎台型', mandarin: '争面子、显摆', pinyin: 'za dae yin', category: '特有', difficulty: 'advanced' },
  { id: '57', shanghai: '有数', mandarin: '心里有数、明白', pinyin: 'yiu su', category: '特有', difficulty: 'intermediate' },
  { id: '58', shanghai: '勿', mandarin: '不', pinyin: 'vae', category: '特有', difficulty: 'beginner' },
  { id: '59', shanghai: '搿个', mandarin: '这个', pinyin: 'geh ge', category: '特有', difficulty: 'beginner' },
  { id: '60', shanghai: '迭个', mandarin: '这个', pinyin: 'dih ge', category: '特有', difficulty: 'beginner' },
]

// 对话练习
export const dialogues: Dialogue[] = [
  {
    id: 'd1',
    title: '初次见面',
    category: '基础',
    lines: [
      { speaker: 'A', shanghai: '侬好！', mandarin: '你好！' },
      { speaker: 'B', shanghai: '侬好！', mandarin: '你好！' },
      { speaker: 'A', shanghai: '我叫小明，侬叫啥名字？', mandarin: '我叫小明，你叫什么名字？' },
      { speaker: 'B', shanghai: '我叫小红。', mandarin: '我叫小红。' },
      { speaker: 'A', shanghai: '好个，以后多联系。', mandarin: '好的，以后多联系。' },
    ]
  },
  {
    id: 'd2',
    title: '买东西',
    category: '日常',
    lines: [
      { speaker: '顾客', shanghai: '搿个几钿？', mandarin: '这个多少钱？' },
      { speaker: '老板', shanghai: '十块洋钿。', mandarin: '十块钱。' },
      { speaker: '顾客', shanghai: '可以便宜点伐？', mandarin: '可以便宜点吗？' },
      { speaker: '老板', shanghai: '好个，八块卖侬。', mandarin: '好的，八块卖给你。' },
      { speaker: '顾客', shanghai: '好个，我买两个。', mandarin: '好的，我买两个。' },
    ]
  },
  {
    id: 'd3',
    title: '问候近况',
    category: '日常',
    lines: [
      { speaker: 'A', shanghai: '侬最近哪能？', mandarin: '你最近怎么样？' },
      { speaker: 'B', shanghai: '还可以，蛮好个。侬呢？', mandarin: '还可以，挺好的。你呢？' },
      { speaker: 'A', shanghai: '我也还好。今朝天气真好。', mandarin: '我也还好。今天天气真好。' },
      { speaker: 'B', shanghai: '是呀，好出来走走。', mandarin: '是呀，好出来走走。' },
    ]
  },
  {
    id: 'd4',
    title: '在餐厅',
    category: '日常',
    lines: [
      { speaker: '服务员', shanghai: '侬想吃点啥？', mandarin: '你想吃什么？' },
      { speaker: '客人', shanghai: '我要吃小笼包。', mandarin: '我要吃小笼包。' },
      { speaker: '服务员', shanghai: '还要点啥？', mandarin: '还要点什么？' },
      { speaker: '客人', shanghai: '再来碗豆浆。', mandarin: '再来碗豆浆。' },
    ]
  },
]

// 课程分类
export const categories = [
  { id: 'all', name: '全部', icon: '📚' },
  { id: '问候', name: '问候语', icon: '👋' },
  { id: '常用', name: '常用词', icon: '💬' },
  { id: '代词', name: '代词', icon: '👤' },
  { id: '时间', name: '时间', icon: '⏰' },
  { id: '数字', name: '数字', icon: '🔢' },
  { id: '动词', name: '动词', icon: '🏃' },
  { id: '形容词', name: '形容词', icon: '✨' },
  { id: '家庭', name: '家庭', icon: '👨‍👩‍👧‍👦' },
  { id: '食物', name: '食物', icon: '🍜' },
  { id: '特有', name: '特有词汇', icon: '🎯' },
]

// 学习进度接口
export interface LearningProgress {
  vocabularyId: string
  mastered: boolean
  practiceCount: number
  lastPracticed: string
  correctCount: number
}

// 课程结构
export interface Course {
  id: string
  title: string
  description: string
  level: 'beginner' | 'intermediate' | 'advanced'
  vocabularyCount: number
  estimatedTime: string
}

export const courses: Course[] = [
  {
    id: 'c1',
    title: '入门课程',
    description: '学习基础问候和常用词',
    level: 'beginner',
    vocabularyCount: 15,
    estimatedTime: '30分钟',
  },
  {
    id: 'c2',
    title: '进阶课程',
    description: '学习日常对话',
    level: 'intermediate',
    vocabularyCount: 25,
    estimatedTime: '45分钟',
  },
  {
    id: 'c3',
    title: '高级课程',
    description: '掌握地道上海话',
    level: 'advanced',
    vocabularyCount: 20,
    estimatedTime: '60分钟',
  },
]
