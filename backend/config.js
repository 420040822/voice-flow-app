// 加载环境变量
import dotenv from 'dotenv'
dotenv.config()

// 配置管理
export const config = {
  // APIMart API配置
  apimart: {
    baseUrl: 'https://api.apimart.ai/v1',
    apiKey: process.env.APIMART_API_KEY || 'sk-Q8nebt52LHbFFnqebCID7XUbBdrxUTNwfVqAVd2KL88fQPel',
    models: {
      gpt4o: 'gpt-4o',
      gpt4oMini: 'gpt-4o-mini',
      claude: 'claude-3-5-sonnet-20241022'
    }
  },

  // Coze ASR配置
  coze: {
    skillPath: '/workspace/projects/extensions/coze-openclaw-plugin/skills/coze-asr/'
  },

  // 归藏PPT配置
  guizang: {
    skillPath: '/workspace/projects/workspace/skills/guizang-ppt-skill/',
    templatePath: '/workspace/projects/workspace/skills/guizang-ppt-skill/assets/template.html'
  },

  // 文件存储路径
  storage: {
    outputPath: '/workspace/projects/workspace/projects/voice-flow-app/artifacts/outputs/'
  }
}

export default config
