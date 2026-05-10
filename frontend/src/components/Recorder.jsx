import React, { useState, useRef, useEffect } from 'react'
import { Mic, Square, Pause, Play, Save, RotateCcw } from 'lucide-react'

export default function Recorder({ onRecordingComplete }) {
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [duration, setDuration] = useState(0)
  const [audioURL, setAudioURL] = useState(null)
  
  const mediaRecorderRef = useRef(null)
  const audioChunksRef = useRef([])
  const timerRef = useRef(null)
  const streamRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop())
    }
  }, [])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      
      mediaRecorderRef.current = new MediaRecorder(stream)
      audioChunksRef.current = []
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }
      
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
        const url = URL.createObjectURL(audioBlob)
        setAudioURL(url)
      }
      
      mediaRecorderRef.current.start(100)
      setIsRecording(true)
      setIsPaused(false)
      setDuration(0)
      
      timerRef.current = setInterval(() => {
        setDuration(prev => prev + 1)
      }, 1000)
      
    } catch (error) {
      console.error('无法访问麦克风:', error)
      alert('无法访问麦克风，请检查权限设置')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
      setIsRecording(false)
      setIsPaused(false)
    }
  }

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume()
        timerRef.current = setInterval(() => {
          setDuration(prev => prev + 1)
        }, 1000)
      } else {
        mediaRecorderRef.current.pause()
        if (timerRef.current) clearInterval(timerRef.current)
      }
      setIsPaused(!isPaused)
    }
  }

  const resetRecording = () => {
    setAudioURL(null)
    setDuration(0)
    audioChunksRef.current = []
  }

  const saveRecording = () => {
    if (audioChunksRef.current.length > 0) {
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
      onRecordingComplete(audioBlob)
    }
  }

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">开始录音</h2>
        <p className="text-gray-500">点击下方按钮开始录制，支持暂停和继续</p>
      </div>

      {/* 录音状态指示器 */}
      <div className="flex flex-col items-center mb-8">
        {/* 波形动画 */}
        {isRecording && (
          <div className="flex items-end gap-1 h-16 mb-4">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="wave-bar w-1 bg-primary-600 rounded-full"
                style={{ height: `${Math.random() * 40 + 20}px` }}
              />
            ))}
          </div>
        )}
        
        {/* 时长显示 */}
        <div className={`text-5xl font-mono font-bold ${isRecording ? 'text-red-500' : 'text-gray-400'}`}>
          {formatDuration(duration)}
        </div>
        
        {isRecording && (
          <div className="mt-2 text-sm text-red-500 font-medium animate-pulse">
            {isPaused ? '已暂停' : '正在录音...'}
          </div>
        )}
      </div>

      {/* 控制按钮 */}
      <div className="flex items-center justify-center gap-4">
        {!isRecording && !audioURL && (
          <button
            onClick={startRecording}
            className="w-20 h-20 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-xl"
          >
            <Mic className="w-10 h-10 text-white" />
          </button>
        )}

        {isRecording && (
          <>
            <button
              onClick={pauseRecording}
              className="w-14 h-14 bg-yellow-500 hover:bg-yellow-600 rounded-full flex items-center justify-center transition-all"
            >
              {isPaused ? (
                <Play className="w-7 h-7 text-white" />
              ) : (
                <Pause className="w-7 h-7 text-white" />
              )}
            </button>
            <button
              onClick={stopRecording}
              className="w-20 h-20 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-all shadow-lg"
            >
              <Square className="w-10 h-10 text-white" />
            </button>
          </>
        )}

        {audioURL && !isRecording && (
          <>
            <audio src={audioURL} controls className="w-full max-w-md mb-4" />
            <div className="flex gap-2">
              <button
                onClick={resetRecording}
                className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg flex items-center gap-2 transition-all"
              >
                <RotateCcw className="w-5 h-5" />
                重新录制
              </button>
              <button
                onClick={saveRecording}
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg flex items-center gap-2 transition-all"
              >
                <Save className="w-5 h-5" />
                使用此录音
              </button>
            </div>
          </>
        )}
      </div>

      {/* 使用提示 */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-medium text-blue-900 mb-2">💡 使用提示</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• 点击红色按钮开始录音</li>
          <li>• 录音过程中可以暂停和继续</li>
          <li>• 录音完成后可以试听、重新录制或使用</li>
          <li>• 使用后将自动进入转写步骤</li>
        </ul>
      </div>
    </div>
  )
}
