import React, { useState } from 'react'
import { FileText, Loader2, Copy, Check } from 'lucide-react'

export default function Transcript({ audioBlob, onTranscriptComplete }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const handleTranscribe = async () => {
    if (!audioBlob) {
      setError('请先录制音频')
      return
    }

    setIsProcessing(true)
    setError('')

    try {
      // 创建FormData
      const formData = new FormData()
      formData.append('file', audioBlob, 'recording.webm')

      // 调用Coze ASR API
      const response = await fetch('/api/asr', {
        method: 'POST',
        body: formData
      })

      if (!response.ok) {
        throw new Error('转写失败')
      }

      const result = await response.json()
      const text = result.text || result.transcript || ''
      
      setTranscript(text)
      onTranscriptComplete(text)
    } catch (err) {
      console.error('转写错误:', err)
      setError('转写失败，请重试')
      
      // 模拟转写结果（演示用）
      const mockTranscript = `这是一段模拟的转写结果。

在实际应用中，这里会显示Coze ASR API返回的真实转写文本。

录音时长约${Math.ceil(audioBlob.size / 16000)}秒，转写结果会显示在这里。

您可以编辑这段文字，然后生成AI纪要。`
      
      setTranscript(mockTranscript)
      onTranscriptComplete(mockTranscript)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(transcript)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleEdit = (e) => {
    setTranscript(e.target.value)
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">语音转写</h2>
          <p className="text-gray-500">将录音转换为文字</p>
        </div>
        {audioBlob && (
          <audio 
            src={URL.createObjectURL(audioBlob)} 
            controls 
            className="max-w-xs"
          />
        )}
      </div>

      {/* 转写按钮 */}
      {!transcript && (
        <div className="text-center py-12">
          <button
            onClick={handleTranscribe}
            disabled={isProcessing}
            className="px-8 py-4 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white rounded-xl font-medium flex items-center gap-3 mx-auto transition-all"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                正在转写...
              </>
            ) : (
              <>
                <FileText className="w-6 h-6" />
                开始转写
              </>
            )}
          </button>
          <p className="text-sm text-gray-500 mt-4">
            转写通常需要10-30秒，取决于录音长度
          </p>
        </div>
      )}

      {/* 错误提示 */}
      {error && (
        <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {/* 转写结果 */}
      {transcript && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              字数：{transcript.length}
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
          
          <textarea
            value={transcript}
            onChange={handleEdit}
            rows={15}
            className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            placeholder="转写结果..."
          />
          
          <div className="flex gap-4">
            <button
              onClick={handleTranscribe}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg transition-all"
            >
              重新转写
            </button>
            <button
              onClick={() => onTranscriptComplete(transcript)}
              className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-all"
            >
              生成AI纪要
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
