# 沪语学堂 - 上海话学习Web应用

一款现代化的上海话学习Web应用，使用最新的前端技术栈构建。

## 技术栈

- **构建工具**: Vite 5.x
- **框架**: React 18.3 + TypeScript
- **状态管理**: Zustand (轻量级状态管理)
- **样式方案**: Tailwind CSS 3.4
- **UI组件**: 自建组件库 (基于 shadcn/ui 设计理念)
- **图标**: Lucide React
- **语音**: Web Speech API

## 功能特性

### 1. 多种学习模式
- **抽认卡学习**: 翻转卡片式的词汇学习
- **测试模式**: 选择题测试学习成果
- **对话练习**: 场景化对话学习

### 2. 丰富的学习内容
- 60+ 精选词汇
- 4 个对话场景
- 10+ 分类
- 3 个难度等级

### 3. 智能学习追踪
- 学习进度统计
- 连续学习天数记录
- 收藏功能
- 掌握程度标记

### 4. 语音功能
- 点击播放发音
- 使用浏览器内置语音合成

### 5. 响应式设计
- 支持桌面和移动设备
- 底部导航栏 (移动端)
- 触摸友好的交互

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
huyu-learn/
├── src/
│   ├── components/       # React组件
│   │   ├── ui/          # UI基础组件
│   │   ├── App.tsx      # 主应用组件
│   │   ├── Header.tsx   # 头部组件
│   │   ├── Flashcard.tsx    # 抽认卡组件
│   │   ├── Quiz.tsx         # 测试组件
│   │   ├── DialoguePractice.tsx  # 对话练习组件
│   │   └── VocabularyList.tsx    # 词汇列表组件
│   ├── data/            # 数据文件
│   │   └── shanghaiDialect.ts    # 上海话学习数据
│   ├── store/           # 状态管理
│   │   └── useStore.ts  # Zustand状态存储
│   ├── utils/           # 工具函数
│   │   └── tts.ts       # 语音合成工具
│   ├── lib/             # 库函数
│   │   └── utils.ts     # 通用工具函数
│   ├── App.tsx          # 应用入口
│   ├── main.tsx         # React入口
│   └── index.css        # 全局样式
├── public/              # 静态资源
├── index.html           # HTML模板
├── package.json         # 项目配置
├── tsconfig.json        # TypeScript配置
├── vite.config.ts       # Vite配置
├── tailwind.config.js   # Tailwind配置
└── README.md            # 项目说明
```

## 核心功能说明

### 学习数据

所有学习数据存储在 `src/data/shanghaiDialect.ts` 中，包括:
- 词汇表 (shanghai, mandarin, pinyin, category, difficulty)
- 对话练习
- 课程分类

### 状态管理

使用 Zustand 进行全局状态管理，支持:
- 学习进度追踪
- 收藏管理
- 统计数据 (连续学习天数等)
- 筛选条件

### 语音功能

使用 Web Speech API 实现文本转语音，支持:
- 朗读上海话词汇
- 朗读对话内容
- 播放状态管理

## 浏览器支持

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## 开发建议

1. **添加新词汇**: 在 `src/data/shanghaiDialect.ts` 中添加
2. **添加新功能**: 创建新组件并在 App.tsx 中集成
3. **样式修改**: 使用 Tailwind CSS 类名
4. **状态管理**: 在 `src/store/useStore.ts` 中添加新状态

## 未来计划

- [ ] 添加更多词汇和对话
- [ ] 集成真实的上海话语音数据
- [ ] 添加复习算法 (间隔重复)
- [ ] 支持离线使用 (PWA)
- [ ] 添加游戏化元素 (成就系统)
- [ ] 深色模式优化

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request!
