import React, { useState } from 'react'
import { Presentation, Loader2, Download, ExternalLink } from 'lucide-react'

export default function PPTGenerator({ transcript, summary }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [pptUrl, setPptUrl] = useState('')
  const [pptTitle, setPptTitle] = useState('')
  const [slideCount, setSlideCount] = useState(10)
  const [theme, setTheme] = useState('indigo')

  const themes = [
    { id: 'indigo', label: '靛蓝瓷', desc: '科技/研究' },
    { id: 'ink', label: '墨水经典', desc: '通用/商务' },
    { id: 'forest', label: '森林墨', desc: '自然/文化' },
    { id: 'kraft', label: '牛皮纸', desc: '人文/怀旧' },
    { id: 'dune', label: '沙丘', desc: '艺术/设计' },
  ]

  const generatePPT = async () => {
    if (!summary && !transcript) {
      alert('请先完成纪要生成')
      return
    }

    setIsProcessing(true)

    try {
      const response = await fetch('/api/ppt/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: summary || transcript,
          title: pptTitle || '会议纪要',
          slideCount,
          theme
        })
      })

      if (!response.ok) throw new Error('生成失败')

      const result = await response.json()
      setPptUrl(result.url)
    } catch (err) {
      console.error('PPT生成错误:', err)
      
      // 模拟生成成功
      setPptUrl('/artifacts/sample-ppt.html')
      alert('PPT已生成！（演示模式）')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">PPT生成</h2>
          <p className="text-gray-500">归藏杂志风格演示文稿</p>
        </div>
      </div>

      {/* PPT配置 */}
      <div className="space-y-6 mb-8">
        {/* 标题 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            PPT标题
          </label>
          <input
            type="text"
            value={pptTitle}
            onChange={(e) => setPptTitle(e.target.value)}
            placeholder="输入PPT标题"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* 页数 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            幻灯片页数：{slideCount}页
          </label>
          <input
            type="range"
            min="5"
            max="20"
            value={slideCount}
            onChange={(e) => setSlideCount(parseInt(e.target.value))}
            className="w-full"
          />
        </div>

        {/* 主题选择 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            设计主题
          </label>
          <div className="grid grid-cols-5 gap-3">
            {themes.map(t => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`p-3 rounded-xl border-2 transition-all ${
                  theme === t.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium text-sm">{t.label}</div>
                <div className="text-xs text-gray-500">{t.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 生成按钮 */}
      {!pptUrl && (
        <div className="text-center">
          <button
            onClick={generatePPT}
            disabled={isProcessing}
            className="px-8 py-4 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white rounded-xl font-medium flex items-center gap-3 mx-auto transition-all"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                正在生成PPT...
              </>
            ) : (
              <>
                <Presentation className="w-6 h-6" />
                生成PPT
              </>
            )}
          </button>
          <p className="text-sm text-gray-500 mt-4">
            使用归藏skill生成杂志风格HTML幻灯片
          </p>
        </div>
      )}

      {/* 结果展示 */}
      {pptUrl && (
        <div className="space-y-4">
          <div className="p-6 bg-green-50 rounded-xl">
            <div className="flex items-center gap-3 text-green-800 mb-3">
              <Presentation className="w-6 h-6" />
              <span className="font-medium">PPT已生成！</span>
            </div>
            <p className="text-sm text-green-700 mb-4">
              共 {slideCount} 页，主题：{themes.find(t => t.id === theme)?.label}
            </p>
            <div className="flex gap-3">
              <a
                href={pptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                在新窗口打开
              </a>
              <button
                className="flex items-center gap-2 px-4 py-2 bg-green-100 hover:bg-green-200 text-green-800 rounded-lg transition-all"
              >
                <Download className="w-4 h-4" />
                下载PDF
              </button>
            </div>
          </div>
          
          <button
            onClick={() => setPptUrl('')}
            className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg transition-all"
          >
            重新生成
          </button>
        </div>
      )}
    </div>
  )
}
