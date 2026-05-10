import React, { useState } from 'react'
import { Sparkles, Loader2, Copy, Check, RefreshCw } from 'lucide-react'

export default function Summary({ transcript, onSummaryComplete }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [summary, setSummary] = useState('')
  const [summaryType, setSummaryType] = useState('structured')
  const [copied, setCopied] = useState(false)

  const summaryTypes = [
    { id: 'structured', label: '结构化纪要', desc: '要点提取、待办事项' },
    { id: 'brief', label: '简要总结', desc: '一句话概括' },
    { id: 'detailed', label: '详细纪要', desc: '完整会议记录' },
  ]

  const generateSummary = async () => {
    if (!transcript) {
      alert('请先完成转写')
      return
    }

    setIsProcessing(true)

    try {
      // 调用GPT API生成纪要
      const response = await fetch('/api/ai/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: transcript,
          type: summaryType
        })
      })

      if (!response.ok) throw new Error('生成失败')

      const result = await response.json()
      setSummary(result.summary)
      onSummaryComplete(result.summary)
    } catch (err) {
      console.error('生成错误:', err)
      
      // 模拟AI纪要结果
      let mockSummary = ''
      
      if (summaryType === 'structured') {
        mockSummary = `# 会议纪要

## 📌 核心要点
- 这是自动提取的会议核心要点
- 支持多级标题结构
- 自动识别关键信息

## ✅ 待办事项
- [ ] 待办事项1
- [ ] 待办事项2
- [ ] 待办事项3

## 👥 参与人
- 发言人A
- 发言人B

## 📅 关键时间节点
- 下次会议时间
- 重要截止日期

## 📎 备注
其他需要记录的信息`
      } else if (summaryType === 'brief') {
        mockSummary = `【简要总结】本次会议讨论了XXX事项，达成YYY共识，下一步将推进ZZZ工作。`
      } else {
        mockSummary = `# 详细会议纪要

## 会议信息
- 时间：2026年5月10日
- 地点：会议室
- 参与人：XXX

## 议程一：XXX讨论
发言人A提出了XXX观点...
发言人B补充了YYY建议...
最终达成共识：ZZZ

## 议程二：YYY讨论
...

## 决议事项
1. XXX
2. YYY

## 下一步行动
- 负责人：XXX
- 截止时间：XXX
- 具体行动：XXX`
      }
      
      setSummary(mockSummary)
      onSummaryComplete(mockSummary)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(summary)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">AI纪要</h2>
          <p className="text-gray-500">智能生成结构化会议纪要</p>
        </div>
        {transcript && (
          <span className="text-sm text-gray-500">
            原文字数：{transcript.length}
          </span>
        )}
      </div>

      {/* 纪要类型选择 */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {summaryTypes.map(type => (
          <button
            key={type.id}
            onClick={() => setSummaryType(type.id)}
            className={`p-4 rounded-xl border-2 transition-all ${
              summaryType === type.id
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="font-medium text-gray-900">{type.label}</div>
            <div className="text-sm text-gray-500">{type.desc}</div>
          </button>
        ))}
      </div>

      {/* 生成按钮 */}
      {!summary && (
        <div className="text-center py-8">
          <button
            onClick={generateSummary}
            disabled={isProcessing || !transcript}
            className="px-8 py-4 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white rounded-xl font-medium flex items-center gap-3 mx-auto transition-all"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                AI正在处理...
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6" />
                生成AI纪要
              </>
            )}
          </button>
        </div>
      )}

      {/* 纪要结果 */}
      {summary && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              字数：{summary.length}
            </span>
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-600" />
                    已复制
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    复制
                  </>
                )}
              </button>
              <button
                onClick={generateSummary}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all"
              >
                <RefreshCw className="w-4 h-4" />
                重新生成
              </button>
            </div>
          </div>
          
          <div className="prose max-w-none">
            <pre className="whitespace-pre-wrap p-6 bg-gray-50 rounded-xl text-sm leading-relaxed">
              {summary}
            </pre>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={() => setSummary('')}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg transition-all"
            >
              返回修改
            </button>
            <button
              onClick={() => onSummaryComplete(summary)}
              className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-all"
            >
              生成PPT
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
