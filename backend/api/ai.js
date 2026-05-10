// AI API集成 (GPT-4o)
import config from '../config.js'

/**
 * 调用GPT-4o生成AI纪要
 * @param {string} text - 原始文本
 * @param {string} type - 纪要类型 (structured/brief/detailed)
 * @returns {Promise<string>} - 生成的纪要
 */
export async function generateSummary(text, type = 'structured') {
  const prompts = {
    structured: `请将以下会议内容整理成结构化纪要，包含：
## 📌 核心要点
（提取3-5个关键要点）

## ✅ 待办事项
（列出具体的待办事项，用复选框格式）

## 👥 参与人
（提取涉及的参与人）

## 📅 关键时间节点
（提取重要的时间信息）

## 📎 备注
（其他需要记录的信息）

原文内容：
${text}`,

    brief: `请用一句话概括以下会议内容的核心要点（不超过50字）：

${text}`,

    detailed: `请将以下会议内容整理成详细的会议纪要，包含：
1. 会议基本信息（时间、地点、参与人）
2. 会议议程和讨论内容
3. 形成的决议和共识
4. 后续行动计划

原文内容：
${text}`
  }

  try {
    const response = await fetch(`${config.apimart.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apimart.apiKey}`
      },
      body: JSON.stringify({
        model: config.apimart.models.gpt4o,
        messages: [
          {
            role: 'system',
            content: '你是一个专业的会议纪要助手，擅长整理会议内容，提取关键信息。'
          },
          {
            role: 'user',
            content: prompts[type]
          }
        ],
        temperature: 0.7,
        stream: false
      })
    })

    if (!response.ok) {
      throw new Error(`AI API错误: ${response.status}`)
    }

    const result = await response.json()
    return result.choices[0].message.content

  } catch (error) {
    console.error('AI生成错误:', error)
    throw error
  }
}

/**
 * 生成延深文档（合同、报告等）
 * @param {string} content - 内容
 * @param {string} docType - 文档类型
 * @returns {Promise<string>} - 生成的文档
 */
export async function generateDocument(content, docType) {
  const docPrompts = {
    contract: `根据以下内容，生成一份正式的合作协议。包含：
- 甲乙双方信息
- 合作内容
- 权利与义务
- 合作期限
- 费用与支付
- 保密条款
- 违约责任
- 争议解决

内容：
${content}`,

    report: `根据以下内容，生成一份工作报告。包含：
- 报告概述
- 工作完成情况
- 数据分析
- 存在问题
- 下一步计划
- 建议与展望

内容：
${content}`,

    summary: `根据以下内容，生成一份工作总结。包含：
- 主要工作回顾
- 重点项目进展
- 取得的成绩
- 存在的问题
- 经验与体会
- 下一步计划

内容：
${content}`,

    letter: `根据以下内容，生成一份商务函件。格式正式、语言得体。

内容：
${content}`,

    proposal: `根据以下内容，生成一份项目方案。包含：
- 项目背景
- 目标与意义
- 实施方案
- 时间计划
- 资源需求
- 预期成果
- 风险分析

内容：
${content}`
  }

  try {
    const response = await fetch(`${config.apimart.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apimart.apiKey}`
      },
      body: JSON.stringify({
        model: config.apimart.models.gpt4o,
        messages: [
          {
            role: 'system',
            content: '你是一个专业的商务文档撰写助手，擅长撰写各类正式文档。'
          },
          {
            role: 'user',
            content: docPrompts[docType] || docPrompts.report
          }
        ],
        temperature: 0.7,
        stream: false
      })
    })

    if (!response.ok) {
      throw new Error(`AI API错误: ${response.status}`)
    }

    const result = await response.json()
    return result.choices[0].message.content

  } catch (error) {
    console.error('文档生成错误:', error)
    throw error
  }
}

export default { generateSummary, generateDocument }
