// API配置
const isDevelopment = import.meta.env.DEV;

// 根据环境选择API地址
export const API_BASE_URL = import.meta.env.VITE_API_URL || (
  isDevelopment 
    ? 'http://localhost:3001'  // 开发环境
    : 'https://your-backend-server.com'  // 生产环境（需要替换）
);

export default {
  API_BASE_URL
};
