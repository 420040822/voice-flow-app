#!/bin/bash

echo "╔═══════════════════════════════════════╗"
echo "║   VoiceFlow 启动脚本                  ║"
echo "╚═══════════════════════════════════════╝"
echo ""

# 检查Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 请先安装Node.js"
    exit 1
fi

# 项目根目录
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"

# 安装前端依赖
echo "📦 安装前端依赖..."
cd "$PROJECT_DIR/frontend"
npm install 2>/dev/null || npm i

# 安装后端依赖
echo "📦 安装后端依赖..."
cd "$PROJECT_DIR/backend"
npm install 2>/dev/null || npm i

echo ""
echo "✅ 依赖安装完成！"
echo ""

# 启动服务
echo "🚀 启动服务..."
echo ""

# 启动后端（后台）
cd "$PROJECT_DIR/backend"
node server.js &
BACKEND_PID=$!

# 等待后端启动
sleep 2

# 启动前端
cd "$PROJECT_DIR/frontend"
npm run dev &
FRONTEND_PID=$!

echo ""
echo "╔═══════════════════════════════════════╗"
echo "║   ✅ 服务已启动！                     ║"
echo "╠═══════════════════════════════════════╣"
echo "║   前端: http://localhost:5173         ║"
echo "║   后端: http://localhost:3001         ║"
echo "╠═══════════════════════════════════════╣"
echo "║   按 Ctrl+C 停止所有服务              ║"
echo "╚═══════════════════════════════════════╝"
echo ""

# 等待用户中断
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
wait
