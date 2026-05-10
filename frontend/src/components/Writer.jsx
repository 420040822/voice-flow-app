import React, { useState } from 'react'
import { FileSignature, Loader2, Copy, Check } from 'lucide-react'

export default function Writer({ transcript, summary }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [output, setOutput] = useState('')
  const [docType, setDocType] = useState('contract')
  const [copied, setCopied] = useState(false)

  const docTypes = [
    { id: 'contract', label: '合同', icon: '📜', desc: '合作协议、服务合同' },
    { id: 'report', label: '报告', icon: '📊', desc: '工作报告、调研报告' },
    { id: 'summary', label: '总结', icon: '📝', desc: '工作总结、项目总结' },
    { id: 'letter', label: '函件', icon: '✉️', desc: '商务函件、通知函' },
    { id: 'proposal', label: '方案', icon: '💡', desc: '项目方案、提案' },
  ]

  const generateDocument = async () => {
    if (!summary && !transcript) {
      alert('请先完成纪要生成')
      return
    }

    setIsProcessing(true)

    try {
      const response = await fetch('/api/ai/write', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: summary || transcript,
          type: docType
        })
      })

      if (!response.ok) throw new Error('生成失败')

      const result = await response.json()
      setOutput(result.document)
    } catch (err) {
      console.error('生成错误:', err)
      
      // 模拟生成结果
      let mockDoc = ''
      
      if (docType === 'contract') {
        mockDoc = `# 合作协议

甲方：XXX公司
乙方：XXX公司

## 第一条 合作内容
双方就XXX事项达成合作协议...

## 第二条 权利与义务
### 甲方的权利与义务
1. ...
2. ...

### 乙方的权利与义务
1. ...
2. ...

## 第三条 合作期限
本协议有效期自X年X月X日至X年X月X日...

## 第四条 费用与支付
...

## 第五条 保密条款
...

## 第六条 违约责任
...

## 第七条 争议解决
...

甲方（签章）：                    乙方（签章）：
日期：                            日期：`
      } else if (docType === 'report') {
        mockDoc = `# 工作报告

## 报告概述
本报告总结了XXX期间的工作情况...

## 一、工作完成情况
### 1. 主要工作
- 完成了XXX
- 推进了YYY
- 实现了ZZZ

### 2. 重点项目
项目名称：XXX
完成进度：XX%
存在问题：...
解决方案：...

## 二、数据分析
...

## 三、存在问题
1. ...
2. ...

## 四、下一步计划
1. ...
2. ...

## 五、建议与展望
...`
      } else {
        mockDoc = `# 文档生成结果

根据会议内容，自动生成的${docTypes.find(d => d.id === docType)?.label}文档。

（这里是AI生成的内容，实际应用中会调用GPT API生成完整的文档）`
      }
      
      setOutput(mockDoc)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">延深写作</h2>
          <p className="text-gray-500">生成合同、报告、方案等文档</p>
        </div>
      </div>

      {/* 文档类型选择 */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {docTypes.map(type => (
          <button
            key={type.id}
            onClick={() => setDocType(type.id)}
            className={`p-4 rounded-xl border-2 transition-all text-center ${
              docType === type.id
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="text-2xl mb-1">{type.icon}</div>
            <div className="font-medium text-gray-900">{type.label}</div>
            <div className="text-xs text-gray-500">{type.desc}</div>
          </button>
        ))}
      </div>

      {/* 生成按钮 */}
      {!output && (
        <div className="text-center py-8">
          <button
            onClick={generateDocument}
            disabled={isProcessing}
            className="px-8 py-4 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white rounded-xl font-medium flex items-center gap-3 mx-auto transition-all"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                AI正在写作...
              </>
            ) : (
              <>
                <FileSignature className="w-6 h-6" />
                生成{docTypes.find(d => d.id === docType)?.label}
              </>
            )}
          </button>
        </div>
      )}

      {/* 生成结果 */}
      {output && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              字数：{output.length}
            </span>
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
          </div>
          
          <div className="prose max-w-none">
            <pre className="whitespace-pre-wrap p-6 bg-gray-50 rounded-xl text-sm leading-relaxed max-h-96 overflow-y-auto">
              {output}
            </pre>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={() => setOutput('')}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg transition-all"
            >
              重新生成
            </button>
            <button
              className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-all"
            >
              导出Word
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
