#!/bin/bash
# VoiceFlow VPS部署脚本
# 在VPS上运行此脚本完成部署

set -e

echo "╔═══════════════════════════════════════╗"
echo "║   VoiceFlow VPS部署脚本               ║"
echo "╚═══════════════════════════════════════╝"
echo ""

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查root权限
if [ "$EUID" -ne 0 ]; then 
   echo -e "${RED}请使用 sudo 运行此脚本${NC}"
   exit 1
fi

# 获取用户输入
echo -e "${YELLOW}请输入配置信息：${NC}"
read -p "域名 (没有则输入IP地址): " DOMAIN
read -p "是否启用HTTPS? (y/n): " ENABLE_HTTPS
read -p "后端API端口 (默认3001): " API_PORT
API_PORT=${API_PORT:-3001}

# 更新系统
echo -e "${GREEN}1. 更新系统...${NC}"
apt update && apt upgrade -y

# 安装依赖
echo -e "${GREEN}2. 安装依赖...${NC}"
apt install -y nginx nodejs npm git certbot python3-certbot-nginx

# 安装PM2
echo -e "${GREEN}3. 安装PM2...${NC}"
npm install -g pm2

# 克隆代码
echo -e "${GREEN}4. 克隆代码...${NC}"
cd /opt
if [ -d "voice-flow-app" ]; then
    cd voice-flow-app
    git pull
else
    git clone https://github.com/420040822/voice-flow-app.git
    cd voice-flow-app
fi

# 安装后端依赖
echo -e "${GREEN}5. 安装后端依赖...${NC}"
cd backend
npm install

# 创建环境变量文件
echo -e "${GREEN}6. 配置环境变量...${NC}"
cat > .env << EOL
# APIMart API Key
APIMART_API_KEY=sk-Q8nebt52LHbFFnqebCID7XUbBdrxUTNwfVqAVd2KL88fQPel

# Coze API Key (需要用户自己提供)
COZE_API_KEY=your_coze_api_key_here
EOL

echo -e "${YELLOW}请编辑 /opt/voice-flow-app/backend/.env 文件，填入真实的API密钥${NC}"

# 启动后端服务
echo -e "${GREEN}7. 启动后端服务...${NC}"
pm2 delete voiceflow-backend 2>/dev/null || true
pm2 start server.js --name voiceflow-backend
pm2 save
pm2 startup

# 构建前端
echo -e "${GREEN}8. 构建前端...${NC}"
cd ../frontend
npm install
npm run build

# 复制PWA文件
cp public/manifest.json dist/
cp public/sw.js dist/

# 配置Nginx
echo -e "${GREEN}9. 配置Nginx...${NC}}

# 前端配置
cat > /etc/nginx/sites-available/voiceflow << EOL
server {
    listen 80;
    server_name $DOMAIN;
    
    root /opt/voice-flow-app/frontend/dist;
    index index.html;
    
    # Gzip压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
    
    # 前端路由支持
    location / {
        try_files \$uri \$uri/ /index.html;
    }
    
    # 静态文件缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # API反向代理
    location /api/ {
        proxy_pass http://localhost:$API_PORT;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOL

# 启用站点
ln -sf /etc/nginx/sites-available/voiceflow /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# 测试Nginx配置
nginx -t

# 重启Nginx
systemctl restart nginx
systemctl enable nginx

# 配置HTTPS
if [ "$ENABLE_HTTPS" = "y" ] || [ "$ENABLE_HTTPS" = "Y" ]; then
    echo -e "${GREEN}10. 配置HTTPS...${NC}"
    certbot --nginx -d $DOMAIN --non-interactive --agree-tos --email admin@$DOMAIN
fi

# 开放防火墙端口
echo -e "${GREEN}11. 配置防火墙...${NC}"
ufw allow 'Nginx Full'
ufw allow OpenSSH
ufw --force enable

echo ""
echo "╔═══════════════════════════════════════╗"
echo "║   ✅ 部署完成！                        ║"
echo "╠═══════════════════════════════════════╣"
echo "║   访问地址: http://$DOMAIN             ║"
if [ "$ENABLE_HTTPS" = "y" ] || [ "$ENABLE_HTTPS" = "Y" ]; then
    echo "║   HTTPS:    https://$DOMAIN            ║"
fi
echo "╠═══════════════════════════════════════╣"
echo "║   后端管理: pm2 list                   ║"
echo "║   日志查看: pm2 logs voiceflow-backend ║"
echo "║   重启服务: pm2 restart voiceflow-backend ║"
echo "╚═══════════════════════════════════════╝"
echo ""
echo -e "${YELLOW}请确保已编辑 /opt/voice-flow-app/backend/.env 文件填入API密钥${NC}"
echo ""
