# VoiceFlow Vercel/Netlify 部署指南

> 🚀 免费、快速的静态网站托管方案

## 📋 部署架构

```
┌─────────────┐      ┌─────────────────┐      ┌─────────────┐
│   用户      │ ───▶ │  Vercel/Netlify │ ───▶ │  后端API    │
│  (浏览器)   │      │  (前端静态托管)  │      │  (你的服务器) │
└─────────────┘      └─────────────────┘      └─────────────┘
                              │
                              ▼
                       ┌─────────────┐
                       │  全球CDN    │
                       │  自动HTTPS  │
                       └─────────────┘
```

---

## 🎯 方案选择

### 方案A：分离部署（推荐）
- **前端**: Vercel/Netlify（免费）
- **后端**: 你的VPS/服务器
- **优点**: 简单、灵活、免费

### 方案B：全托管部署
- **前端**: Vercel/Netlify
- **后端**: Railway/Render/Heroku（免费额度）
- **优点**: 完全托管，无需维护服务器

---

## 🚀 方案A：分离部署步骤

### 1. 准备后端服务器

确保你的后端API可以通过公网访问：

```
后端地址: http://your-server-ip:3001
或: https://api.yourdomain.com
```

**测试后端：**
```bash
curl http://your-server-ip:3001/api/health
```

### 2. 配置前端API地址

编辑 `frontend/src/config/api.js`：

```javascript
export const API_BASE_URL = 'https://your-backend-server.com';
```

或在构建时设置环境变量：

```bash
export VITE_API_URL=https://your-backend-server.com
npm run build
```

### 3. 部署到 Vercel

#### 方式1：通过GitHub自动部署（推荐）

1. **Fork或推送代码到GitHub**
   ```bash
   git push origin main
   ```

2. **登录 Vercel**
   - 访问 https://vercel.com
   - 用GitHub账号登录

3. **导入项目**
   - 点击 "Add New Project"
   - 选择 `voice-flow-app` 仓库
   - 框架预设选择 "Vite"
   - 根目录选择 `frontend`

4. **配置构建设置**
   ```
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

5. **添加环境变量**
   ```
   VITE_API_URL=https://your-backend-server.com
   ```

6. **部署**
   - 点击 "Deploy"
   - 等待构建完成
   - 获得 `https://voiceflow-xxxx.vercel.app`

#### 方式2：Vercel CLI

```bash
# 安装Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
cd frontend
vercel --prod

# 设置环境变量
vercel env add VITE_API_URL
```

### 4. 部署到 Netlify

#### 方式1：通过GitHub自动部署

1. **登录 Netlify**
   - 访问 https://www.netlify.com
   - 用GitHub账号登录

2. **导入项目**
   - 点击 "Add new site" → "Import an existing project"
   - 选择GitHub仓库

3. **构建设置**
   ```
   Base directory: frontend
   Build command: npm run build
   Publish directory: dist
   ```

4. **添加环境变量**
   - Site settings → Environment variables
   - `VITE_API_URL` = `https://your-backend-server.com`

5. **部署**
   - 点击 "Deploy site"

#### 方式2：Netlify CLI

```bash
# 安装Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 初始化
cd frontend
netlify init

# 部署
netlify deploy --prod
```

---

## 🚀 方案B：全托管部署（无服务器）

如果你**没有VPS**，可以将后端也部署到免费服务：

### 后端部署选项

| 服务 | 免费额度 | 特点 |
|------|---------|------|
| **Railway** | $5/月 | 简单，支持Docker |
| **Render** | 永久免费 | 自动部署，支持Web服务 |
| **Heroku** | 550小时/月 | 老牌，生态成熟 |
| **Fly.io** | $5/月 | 全球边缘部署 |

### Render部署步骤（推荐）

1. **登录 Render**
   - 访问 https://render.com
   - 用GitHub账号登录

2. **创建Web Service**
   - New → Web Service
   - 选择GitHub仓库

3. **配置**
   ```
   Name: voiceflow-backend
   Root Directory: backend
   Build Command: npm install
   Start Command: node server.js
   ```

4. **添加环境变量**
   ```
   APIMART_API_KEY=sk-xxxx
   COZE_API_KEY=pat-xxxx
   ```

5. **部署**
   - 点击 "Create Web Service"
   - 获得 `https://voiceflow-backend.onrender.com`

6. **更新前端配置**
   - 在Vercel/Netlify中添加环境变量：
   ```
   VITE_API_URL=https://voiceflow-backend.onrender.com
   ```

---

## 🔧 配置CORS（跨域）

如果你的后端和前端域名不同，需要配置CORS：

编辑 `backend/server.js`：

```javascript
// 允许前端域名访问
app.use(cors({
  origin: [
    'https://voiceflow-yourname.vercel.app',
    'https://voiceflow-yourname.netlify.app',
    'http://localhost:5173'  // 开发环境
  ],
  credentials: true
}));
```

---

## 📱 配置PWA

部署后，确保 `manifest.json` 和 `sw.js` 可以正常访问：

```
https://your-site.vercel.app/manifest.json
https://your-site.vercel.app/sw.js
```

**在Chrome DevTools中检查：**
1. Application → Manifest
2. Application → Service Workers

---

## ✅ 部署检查清单

- [ ] 前端成功部署到Vercel/Netlify
- [ ] 后端API可以通过公网访问
- [ ] 前端可以调用后端API（无CORS错误）
- [ ] PWA配置正确（manifest.json + Service Worker）
- [ ] HTTPS已启用（Vercel/Netlify自动提供）
- [ ] 自定义域名（可选）

---

## 🆘 常见问题

### 1. API调用失败（404/500）

检查 `vercel.json` 或 `netlify.toml` 中的redirect配置：
```json
{
  "src": "/api/(.*)",
  "dest": "https://your-backend.com/api/$1"
}
```

### 2. CORS错误

在后端添加允许的域名：
```javascript
app.use(cors({
  origin: 'https://your-frontend.vercel.app'
}));
```

### 3. 环境变量不生效

- Vercel: Settings → Environment Variables
- Netlify: Site settings → Environment variables

### 4. 构建失败

检查构建日志，确保：
- `package.json` 中的依赖正确
- 构建命令正确：`npm run build`
- 输出目录正确：`dist`

---

## 🎉 完成！

部署完成后，你将拥有：
- 🌐 全球CDN加速的网站
- 🔒 自动HTTPS证书
- 📱 PWA支持（可安装到手机桌面）
- 🔄 自动部署（代码push后自动更新）

**访问你的应用：**
- Vercel: `https://voiceflow-xxxx.vercel.app`
- Netlify: `https://voiceflow-xxxx.netlify.app`

---

## 📞 需要帮助？

- Vercel文档: https://vercel.com/docs
- Netlify文档: https://docs.netlify.com
- GitHub Issues: https://github.com/420040822/voice-flow-app/issues
