# VoiceFlow VPS部署指南

## 🚀 快速部署（推荐Docker方案）

### 前提条件
- 一台Linux VPS（Ubuntu 20.04+ / CentOS 8+）
- 已安装 Docker 和 Docker Compose
- 域名（可选，但推荐）

### 部署步骤

#### 1. 连接VPS并安装Docker

```bash
# 连接到VPS
ssh root@your-vps-ip

# 安装Docker（Ubuntu）
curl -fsSL https://get.docker.com | sh

# 安装Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

#### 2. 克隆代码

```bash
cd /opt
git clone https://github.com/420040822/voice-flow-app.git
cd voice-flow-app
```

#### 3. 配置环境变量

```bash
# 编辑 .env 文件
nano .env
```

添加以下内容：
```env
APIMART_API_KEY=sk-Q8nebt52LHbFFnqebCID7XUbBdrxUTNwfVqAVd2KL88fQPel
COZE_API_KEY=your_coze_api_key_here
```

#### 4. 启动服务

```bash
docker-compose up -d
```

#### 5. 验证部署

```bash
# 查看容器状态
docker-compose ps

# 查看日志
docker-compose logs -f
```

#### 6. 访问应用

- 浏览器访问：http://your-vps-ip
- 如果配置了域名：http://your-domain.com

---

## 🐧 手动部署方案（无Docker）

### 运行一键部署脚本

```bash
# 下载部署脚本
wget https://raw.githubusercontent.com/420040822/voice-flow-app/main/deploy/vps-deploy.sh

# 运行脚本
sudo bash vps-deploy.sh
```

脚本会自动完成：
- ✅ 安装Nginx、Node.js、PM2
- ✅ 克隆代码
- ✅ 安装依赖
- ✅ 配置Nginx反向代理
- ✅ 启动后端服务
- ✅ 可选：配置HTTPS

---

## 🔒 HTTPS配置（推荐）

### 使用Let's Encrypt免费证书

```bash
# 安装Certbot
sudo apt install certbot python3-certbot-nginx

# 申请证书
sudo certbot --nginx -d your-domain.com

# 自动续期测试
sudo certbot renew --dry-run
```

---

## 🔧 常用维护命令

### Docker方案

```bash
# 查看容器状态
docker-compose ps

# 查看日志
docker-compose logs -f backend
docker-compose logs -f frontend

# 重启服务
docker-compose restart

# 更新代码
git pull
docker-compose up -d --build

# 停止服务
docker-compose down
```

### 手动部署方案

```bash
# 查看后端状态
pm2 status

# 查看日志
pm2 logs voiceflow-backend

# 重启后端
pm2 restart voiceflow-backend

# 重启Nginx
sudo systemctl restart nginx

# 查看Nginx日志
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

---

## 📱 移动端PWA安装

部署完成后，用户可以通过以下方式安装：

### iPhone (Safari)
1. 访问网站
2. 点击底部"分享"按钮
3. 选择"添加到主屏幕"

### Android (Chrome)
1. 访问网站
2. 点击右上角菜单
3. 选择"添加到主屏幕"

---

## ⚠️ 常见问题

### 1. 后端API无法访问

检查防火墙：
```bash
sudo ufw status
sudo ufw allow 3001
```

### 2. 前端显示空白页

检查Nginx配置：
```bash
sudo nginx -t
sudo systemctl restart nginx
```

### 3. API返回错误

检查环境变量：
```bash
# Docker方案
docker-compose exec backend cat .env

# 手动方案
cat /opt/voice-flow-app/backend/.env
```

---

## 📞 需要帮助？

- GitHub Issues: https://github.com/420040822/voice-flow-app/issues
- 部署问题请提供：
  - VPS系统版本
  - 部署方式（Docker/手动）
  - 错误日志

---

**祝你部署顺利！** 🎉
