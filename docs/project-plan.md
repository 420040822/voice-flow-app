# 语音工作流应用 - 项目计划

## 项目概述
**VoiceFlow** - 一个集成录音、转写、AI纪要、PPT生成、延深写作的Web应用

## 核心工作流
```
🎙️ 录音 → 📝 ASR转写 → 🤖 AI纪要 → 📊 PPT生成 / 📄 延深写作
```

## 技术架构

### 前端
- React 18 + Vite
- Tailwind CSS
- Lucide Icons
- Web Audio API (录音)
- MediaRecorder API

### 后端/API集成
- Coze ASR API (语音转写)
- APIMart GPT-4o API (AI处理)
- 归藏PPT Skill (PPT生成)

### 存储
- LocalStorage (本地存储)
- IndexedDB (音频文件)

## 模块划分

### 1. 录音模块
- Web Audio API录音
- 暂停/继续/停止
- 音频波形可视化
- 文件保存

### 2. 转写模块
- 调用Coze ASR API
- 实时转写显示
- 转写结果编辑

### 3. AI纪要模块
- 调用GPT-4o API
- 自动提取要点
- 生成结构化纪要
- 多种纪要模板

### 4. PPT生成模块
- 集成归藏skill
- 杂志风格PPT
- 一键生成HTML/PDF

### 5. 延深写作模块
- 合同生成
- 报告生成
- 总结生成
- 自定义模板

## 开发阶段

### Phase 1: MVP核心 (当前)
- ✅ 项目架构设计
- 🔄 录音功能
- 🔄 ASR转写
- 🔄 AI纪要生成

### Phase 2: 内容输出
- PPT生成
- 延深写作

### Phase 3: 企业功能
- 用户管理
- 历史记录
- 团队协作

## 文件结构
```
voice-flow-app/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── api/
│   │   ├── utils/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── api/
│   └── config/
├── docs/
│   ├── architecture.md
│   └── api-docs.md
└── artifacts/
    └── outputs/
```

## API配置

### Coze ASR
- Skill路径: /workspace/projects/extensions/coze-openclaw-plugin/skills/coze-asr/
- API: Coze ASR API

### GPT-4o
- Provider: APIMart
- API Key: sk-Q8nebt52LHbFFnqebCID7XUbBdrxUTNwfVqAVd2KL88fQPel
- Base URL: https://api.apimart.ai/v1

### 归藏PPT
- Skill路径: /workspace/projects/workspace/skills/guizang-ppt-skill/
