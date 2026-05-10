import React, { useState } from 'react'
import { Mic, FileText, Presentation, FileSignature, History, Settings } from 'lucide-react'
import Recorder from './components/Recorder'
import Transcript from './components/Transcript'
import Summary from './components/Summary'
import PPTGenerator from './components/PPTGenerator'
import Writer from './components/Writer'
import FileManager from './components/FileManager'

function App() {
  const [activeTab, setActiveTab] = useState('record')
  const [currentSession, setCurrentSession] = useState({
    id: null,
    audioBlob: null,
    transcript: '',
    summary: ''
  })

  const tabs = [
    { id: 'record', label: '录音', icon: Mic },
    { id: 'transcript', label: '转写', icon: FileText },
    { id: 'summary', label: '纪要', icon: FileText },
    { id: 'ppt', label: 'PPT', icon: Presentation },
    { id: 'writer', label: '写作', icon: FileSignature },
    { id: 'files', label: '文件', icon: History },
  ]

  const handleRecordingComplete = (audioBlob) => {
    const sessionId = Date.now()
    setCurrentSession({
      id: sessionId,
      audioBlob: audioBlob,
      transcript: '',
      summary: ''
    })
    setActiveTab('transcript')
  }

  const handleTranscriptComplete = (text) => {
    setCurrentSession(prev => ({ ...prev, transcript: text }))
    setActiveTab('summary')
  }

  const handleSummaryComplete = (summary) => {
    setCurrentSession(prev => ({ ...prev, summary: summary }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                <Mic className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">VoiceFlow</h1>
                <p className="text-sm text-gray-500">语音工作流应用</p>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      {/* 工作流步骤指示 */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 py-3 overflow-x-auto">
            {tabs.map((tab, index) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* 主内容区 */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'record' && (
          <Recorder onRecordingComplete={handleRecordingComplete} />
        )}
        {activeTab === 'transcript' && (
          <Transcript
            audioBlob={currentSession.audioBlob}
            onTranscriptComplete={handleTranscriptComplete}
          />
        )}
        {activeTab === 'summary' && (
          <Summary
            transcript={currentSession.transcript}
            onSummaryComplete={handleSummaryComplete}
          />
        )}
        {activeTab === 'ppt' && (
          <PPTGenerator transcript={currentSession.transcript} summary={currentSession.summary} />
        )}
        {activeTab === 'writer' && (
          <Writer transcript={currentSession.transcript} summary={currentSession.summary} />
        )}
        {activeTab === 'files' && <FileManager />}
      </main>
    </div>
  )
}

export default App
