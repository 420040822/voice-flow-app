import express from 'express'
import cors from 'cors'
import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'

import { transcribeAudio } from './api/asr.js'
import { generateSummary, generateDocument } from './api/ai.js'
import { generatePPT } from './api/ppt.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const port = 3001

// 中间件
app.use(cors())
app.use(express.json())

// 文件上传配置
const upload = multer({
  dest: '/tmp/voiceflow-uploads/',
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB限制
})

// 静态文件服务
app.use('/artifacts', express.static(path.join(__dirname, '../artifacts/outputs')))

// ========== API路由 ==========

// ASR转写
app.post('/api/asr', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '请上传音频文件' })
    }

    const text = await transcribeAudio(req.file.path)
    res.json({ text })

  } catch (error) {
    console.error('ASR错误:', error)
    res.status(500).json({ error: error.message })
  }
})

// AI纪要生成
app.post('/api/ai/summary', async (req, res) => {
  try {
    const { text, type } = req.body
    
    if (!text) {
      return res.status(400).json({ error: '请提供文本内容' })
    }

    const summary = await generateSummary(text, type)
    res.json({ summary })

  } catch (error) {
    console.error('纪要生成错误:', error)
    res.status(500).json({ error: error.message })
  }
})

// 延深写作
app.post('/api/ai/write', async (req, res) => {
  try {
    const { content, type } = req.body
    
    if (!content) {
      return res.status(400).json({ error: '请提供内容' })
    }

    const document = await generateDocument(content, type)
    res.json({ document })

  } catch (error) {
    console.error('文档生成错误:', error)
    res.status(500).json({ error: error.message })
  }
})

// PPT生成
app.post('/api/ppt/generate', async (req, res) => {
  try {
    const { content, title, slideCount, theme } = req.body
    
    if (!content) {
      return res.status(400).json({ error: '请提供内容' })
    }

    const outputPath = await generatePPT(content, { title, slideCount, theme })
    const filename = path.basename(outputPath)
    
    res.json({
      success: true,
      url: `/artifacts/${filename}`,
      filename
    })

  } catch (error) {
    console.error('PPT生成错误:', error)
    res.status(500).json({ error: error.message })
  }
})

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// 启动服务器
app.listen(port, () => {
  console.log(`
╔═══════════════════════════════════════╗
║   VoiceFlow API Server                ║
║   Running on http://localhost:${port}   ║
╚═══════════════════════════════════════╝

API Endpoints:
  POST /api/asr           - 语音转写
  POST /api/ai/summary    - 生成纪要
  POST /api/ai/write      - 延深写作
  POST /api/ppt/generate  - 生成PPT
  GET  /api/health        - 健康检查
  `)
})

export default app
