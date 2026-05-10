// ASR语音转写API集成
import config from '../config.js'

/**
 * 调用Coze ASR API进行语音转写
 * @param {Blob} audioBlob - 音频Blob对象
 * @returns {Promise<string>} - 转写文本
 */
export async function transcribeAudio(audioBlob) {
  try {
    // 创建FormData
    const formData = new FormData()
    formData.append('file', audioBlob, 'recording.webm')

    // 调用Coze ASR API
    // 这里需要根据实际的Coze ASR API文档调整
    const response = await fetch('https://api.coze.cn/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.COZE_API_KEY || ''}`
      },
      body: formData
    })

    if (!response.ok) {
      throw new Error(`ASR API错误: ${response.status}`)
    }

    const result = await response.json()
    return result.text || result.transcript || ''

  } catch (error) {
    console.error('ASR转写错误:', error)
    throw error
  }
}

/**
 * 使用本地Coze ASR skill进行转写
 * @param {string} audioPath - 音频文件路径
 * @returns {Promise<string>} - 转写文本
 */
export async function transcribeWithSkill(audioPath) {
  // 使用Coze ASR skill
  const { execSync } = require('child_process')
  
  try {
    const skillPath = config.coze.skillPath
    const result = execSync(`node ${skillPath}/scripts/asr.mjs --file ${audioPath}`, {
      encoding: 'utf-8'
    })
    
    return result.trim()
  } catch (error) {
    console.error('Skill转写错误:', error)
    throw error
  }
}

export default { transcribeAudio, transcribeWithSkill }
