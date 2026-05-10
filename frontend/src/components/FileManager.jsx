import React, { useState, useEffect } from 'react'
import { History, Trash2, Download, Play } from 'lucide-react'

export default function FileManager() {
  const [sessions, setSessions] = useState([])
  const [selectedSession, setSelectedSession] = useState(null)

  useEffect(() => {
    // 从LocalStorage加载历史记录
    const saved = localStorage.getItem('voiceflow_sessions')
    if (saved) {
      setSessions(JSON.parse(saved))
    }
  }, [])

  const deleteSession = (id) => {
    const updated = sessions.filter(s => s.id !== id)
    setSessions(updated)
    localStorage.setItem('voiceflow_sessions', JSON.stringify(updated))
  }

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">历史记录</h2>
          <p className="text-gray-500">查看和管理您的录音和纪要</p>
        </div>
        <span className="text-sm text-gray-500">
          共 {sessions.length} 条记录
        </span>
      </div>

      {sessions.length === 0 ? (
        <div className="text-center py-12">
          <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">暂无历史记录</p>
          <p className="text-sm text-gray-400 mt-2">开始录音后将自动保存</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map(session => (
            <div
              key={session.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Play className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">
                    {session.title || '未命名录音'}
                  </div>
                  <div className="text-sm text-gray-500 flex items-center gap-3">
                    <span>{formatDate(session.id)}</span>
                    <span>•</span>
                    <span>{formatDuration(session.duration || 0)}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedSession(session)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-all"
                  title="查看详情"
                >
                  <Download className="w-5 h-5 text-gray-600" />
                </button>
                <button
                  onClick={() => deleteSession(session.id)}
                  className="p-2 hover:bg-red-100 rounded-lg transition-all"
                  title="删除"
                >
                  <Trash2 className="w-5 h-5 text-red-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 使用提示 */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-medium text-blue-900 mb-2">💡 存储说明</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• 音频和纪要存储在浏览器本地</li>
          <li>• 清除浏览器数据会导致记录丢失</li>
          <li>• 建议定期导出重要内容</li>
        </ul>
      </div>
    </div>
  )
}
