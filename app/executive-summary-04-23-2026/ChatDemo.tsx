'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

interface Message {
  role: 'user' | 'ai'
  text: string
}

const TYPING_SPEED = 40 // ms per character
const PAUSE_AFTER_SEND = 800
const PAUSE_AFTER_STEP = 1500
const LOOP_DELAY = 5000

const STEPS = [
  {
    userMessage: "Build me a dashboard that tracks Apple's stock vs revenue",
    aiResponse: "I'll create a dashboard showing Apple's stock price alongside quarterly revenue data.",
  },
  {
    userMessage: "Add market cap and EBITDA as tiles at the top",
    aiResponse: "Added 4 metric tiles: Stock Price, Q4 Revenue, Market Cap, and EBITDA.",
  },
  {
    userMessage: "Theme this with Apple's logo and colors",
    aiResponse: "Applied Apple's brand colors and added their logo to the dashboard.",
  },
]

export default function ChatDemo() {
  const [typingText, setTypingText] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)
  const [showTiles, setShowTiles] = useState(false)
  const [appleTheme, setAppleTheme] = useState(false)
  const [chartAnimating, setChartAnimating] = useState(false)
  const chatScrollRef = useRef<HTMLDivElement>(null)

  // Type text character by character
  const typeText = useCallback((text: string): Promise<void> => {
    return new Promise((resolve) => {
      setIsTyping(true)
      let i = 0
      const interval = setInterval(() => {
        if (i < text.length) {
          setTypingText(text.slice(0, i + 1))
          i++
        } else {
          clearInterval(interval)
          setIsTyping(false)
          resolve()
        }
      }, TYPING_SPEED)
    })
  }, [])

  // Send message (add to history, clear input)
  const sendMessage = useCallback((text: string, role: 'user' | 'ai') => {
    setMessages((prev) => [...prev, { role, text }])
    if (role === 'user') {
      setTypingText('')
    }
  }, [])

  // Run animation sequence
  const runAnimation = useCallback(async () => {
    // Reset state
    setMessages([])
    setTypingText('')
    setShowDashboard(false)
    setShowTiles(false)
    setAppleTheme(false)
    setChartAnimating(false)

    await new Promise((r) => setTimeout(r, 1000))

    // Step 1: Show dashboard
    await typeText(STEPS[0].userMessage)
    await new Promise((r) => setTimeout(r, PAUSE_AFTER_SEND))
    sendMessage(STEPS[0].userMessage, 'user')
    await new Promise((r) => setTimeout(r, 500))
    sendMessage(STEPS[0].aiResponse, 'ai')
    setShowDashboard(true)
    setChartAnimating(true)
    await new Promise((r) => setTimeout(r, PAUSE_AFTER_STEP))

    // Step 2: Add tiles
    await typeText(STEPS[1].userMessage)
    await new Promise((r) => setTimeout(r, PAUSE_AFTER_SEND))
    sendMessage(STEPS[1].userMessage, 'user')
    await new Promise((r) => setTimeout(r, 500))
    sendMessage(STEPS[1].aiResponse, 'ai')
    setShowTiles(true)
    await new Promise((r) => setTimeout(r, PAUSE_AFTER_STEP))

    // Step 3: Apple theme
    await typeText(STEPS[2].userMessage)
    await new Promise((r) => setTimeout(r, PAUSE_AFTER_SEND))
    sendMessage(STEPS[2].userMessage, 'user')
    await new Promise((r) => setTimeout(r, 500))
    sendMessage(STEPS[2].aiResponse, 'ai')
    setAppleTheme(true)
    await new Promise((r) => setTimeout(r, LOOP_DELAY))

    // Loop
    runAnimation()
  }, [typeText, sendMessage])

  // Start animation on mount
  useEffect(() => {
    runAnimation()
  }, [runAnimation])

  // Scroll chat container (not page) when messages change
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight
    }
  }, [messages])

  const latestUserMessage = messages.filter((m) => m.role === 'user').slice(-1)[0]

  return (
    <div className="w-full">
      {/* Desktop Layout */}
      <div className="hidden md:flex items-start justify-center gap-4 min-h-[420px]">
        {/* Dashboard Panel */}
        <div
          className={`transition-all duration-700 ease-out overflow-hidden ${
            showDashboard ? 'w-[500px] opacity-100' : 'w-0 opacity-0'
          }`}
        >
          <Dashboard
            showTiles={showTiles}
            appleTheme={appleTheme}
            chartAnimating={chartAnimating}
          />
        </div>

        {/* Chat Panel */}
        <div
          className={`transition-all duration-700 ease-out ${
            showDashboard ? 'w-[360px]' : 'w-[600px]'
          }`}
        >
          <ChatPanel
            messages={messages}
            typingText={typingText}
            isTyping={isTyping}
            scrollRef={chatScrollRef}
          />
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden flex flex-col h-[360px]">
        {/* Dashboard */}
        <div className="flex-1 relative">
          {showDashboard ? (
            <Dashboard
              showTiles={showTiles}
              appleTheme={appleTheme}
              chartAnimating={chartAnimating}
              mobile
            />
          ) : (
            <div className="h-full flex items-center justify-center">
              <ChatPanelInitial />
            </div>
          )}

          {/* Floating message bubble */}
          {latestUserMessage && showDashboard && (
            <div className="absolute bottom-3 right-3 max-w-[70%] animate-slide-up">
              <div className="bg-blue-500 text-white text-xs px-3 py-2 rounded-xl rounded-br-sm shadow-lg">
                {latestUserMessage.text}
              </div>
            </div>
          )}
        </div>

        {/* Compact input */}
        <div className="bg-[rgba(30,30,40,0.9)] border-t border-gray-700 p-3">
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-800/50 rounded-lg px-3 py-2 text-sm text-gray-300 min-h-[36px] flex items-center">
              {typingText && (
                <>
                  <span>{typingText}</span>
                  <span className="animate-pulse ml-0.5">|</span>
                </>
              )}
              {!typingText && (
                <span className="text-gray-500">Ask anything...</span>
              )}
            </div>
            <button className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ChatPanelInitial() {
  return (
    <div className="text-center px-6">
      {/* Small logo */}
      <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 30" fill="none" className="w-8 h-8">
          <path fill="#E71D73" d="M.175 2.13a.524.524 0 0 1 .67.044L18.747 21.07l-.777.626L3.177 6.06l11.424 19.328 13.173-10.495.648.755-13.648 10.863a.514.514 0 0 1-.39.108.537.537 0 0 1-.345-.238L.068 2.757a.503.503 0 0 1 .13-.648l-.022.022Z"/>
          <path fill="#1F78BE" d="m20.518 22.97 4.621 4.881 13.864-19.09.843.562L25.593 28.93a.504.504 0 0 1-.367.216h-.043a.506.506 0 0 1-.368-.151l-5.096-5.377.777-.627.022-.021Z"/>
          <path fill="#1F78BE" d="M40.99 4.377s.238-.13.368-.109c.13 0 .259.087.324.195l6.478 8.141c.151.195.151.475 0 .648a.472.472 0 0 1-.626.086l-8.228-5.312.82-.648 5.378 3.477-4.276-5.377-10.797 8.595-.648-.756L40.99 4.398v-.021Z"/>
          <path fill="#F39200" d="m15.313 16.297.885.928 2.03-14.727S30.688 17.139 30.71 17.16l1.253-.044L18.27 1.03a.473.473 0 0 0-.518-.15.485.485 0 0 0-.345.41l-2.074 15.03-.021-.022Z"/>
        </svg>
      </div>
      <p className="text-gray-400 text-sm">Build with AI. Find deeper insights, faster.</p>
    </div>
  )
}

function ChatPanel({
  messages,
  typingText,
  isTyping,
  scrollRef,
}: {
  messages: Message[]
  typingText: string
  isTyping: boolean
  scrollRef: React.RefObject<HTMLDivElement | null>
}) {
  return (
    <div className="bg-[rgba(30,30,40,0.8)] rounded-2xl border border-gray-700/50 shadow-2xl overflow-hidden h-[420px] flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-700/50 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 30" fill="none" className="w-5 h-5">
            <path fill="#fff" d="M.175 2.13a.524.524 0 0 1 .67.044L18.747 21.07l-.777.626L3.177 6.06l11.424 19.328 13.173-10.495.648.755-13.648 10.863a.514.514 0 0 1-.39.108.537.537 0 0 1-.345-.238L.068 2.757a.503.503 0 0 1 .13-.648l-.022.022Z"/>
            <path fill="#fff" opacity="0.7" d="m20.518 22.97 4.621 4.881 13.864-19.09.843.562L25.593 28.93a.504.504 0 0 1-.367.216h-.043a.506.506 0 0 1-.368-.151l-5.096-5.377.777-.627.022-.021Z"/>
          </svg>
        </div>
        <div>
          <p className="text-white text-sm font-medium">Papercrane</p>
          <p className="text-gray-500 text-xs">Build with AI</p>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && !typingText && (
          <div className="h-full flex items-center justify-center">
            <ChatPanelInitial />
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'ai' && (
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mr-2 flex-shrink-0">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
            )}
            <div
              className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                msg.role === 'user'
                  ? 'bg-blue-500 text-white rounded-br-sm'
                  : 'bg-gray-700/50 text-gray-200 rounded-bl-sm'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-700/50">
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-gray-800/50 rounded-xl px-4 py-2.5 text-sm text-gray-300 min-h-[40px] flex items-center">
            {typingText && (
              <>
                <span>{typingText}</span>
                <span className="animate-pulse ml-0.5">|</span>
              </>
            )}
            {!typingText && (
              <span className="text-gray-500">Ask anything...</span>
            )}
          </div>
          <button className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isTyping ? 'bg-cyan-500' : 'bg-gray-700'}`}>
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

function Dashboard({
  showTiles,
  appleTheme,
  chartAnimating,
  mobile = false,
}: {
  showTiles: boolean
  appleTheme: boolean
  chartAnimating: boolean
  mobile?: boolean
}) {
  return (
    <div
      className={`rounded-2xl border overflow-hidden h-full transition-all duration-500 ${
        appleTheme
          ? 'bg-white border-gray-200'
          : 'bg-[#0d0d12] border-gray-800'
      }`}
      style={{ minHeight: mobile ? '280px' : '420px' }}
    >
      {/* Header */}
      <div className={`p-3 sm:p-4 border-b transition-colors duration-500 ${appleTheme ? 'border-gray-200' : 'border-gray-800'}`}>
        <div className="flex items-center gap-2">
          {appleTheme && (
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
          )}
          <div>
            <h3 className={`text-sm sm:text-base font-semibold transition-colors duration-500 ${appleTheme ? 'text-[#1d1d1f]' : 'text-white'}`}>
              Apple Inc. (AAPL)
            </h3>
            <p className={`text-xs transition-colors duration-500 ${appleTheme ? 'text-gray-500' : 'text-gray-500'}`}>
              Stock Price vs Quarterly Revenue
            </p>
          </div>
        </div>
      </div>

      {/* Tiles */}
      <div
        className={`grid grid-cols-4 gap-1.5 sm:gap-2 p-2 sm:p-3 transition-all duration-500 ${
          showTiles ? 'opacity-100 max-h-24' : 'opacity-0 max-h-0 overflow-hidden p-0'
        }`}
      >
        <MetricTile
          label="Stock Price"
          value="$192.53"
          color={appleTheme ? '#0071e3' : '#3b82f6'}
          appleTheme={appleTheme}
        />
        <MetricTile
          label="Q4 Revenue"
          value="$120B"
          color={appleTheme ? '#34c759' : '#22c55e'}
          appleTheme={appleTheme}
        />
        <MetricTile
          label="Market Cap"
          value="$2.95T"
          color={appleTheme ? '#af52de' : '#a855f7'}
          appleTheme={appleTheme}
        />
        <MetricTile
          label="EBITDA"
          value="$130B"
          color={appleTheme ? '#ff9500' : '#f97316'}
          appleTheme={appleTheme}
        />
      </div>

      {/* Chart */}
      <div className={`p-2 sm:p-4 ${showTiles ? '' : 'pt-4'}`}>
        <StockChart appleTheme={appleTheme} animating={chartAnimating} mobile={mobile} />
      </div>

      {/* Legend - hidden on mobile */}
      {!mobile && (
        <div className={`px-4 pb-3 flex items-center justify-center gap-6 text-xs transition-colors duration-500 ${appleTheme ? 'text-gray-600' : 'text-gray-400'}`}>
          <div className="flex items-center gap-1.5">
            <div className={`w-3 h-0.5 rounded transition-colors duration-500 ${appleTheme ? 'bg-[#0071e3]' : 'bg-blue-400'}`} />
            <span>Stock Price</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className={`w-3 h-3 rounded-sm transition-colors duration-500 ${appleTheme ? 'bg-[#34c759]/40' : 'bg-green-500/40'}`} />
            <span>Quarterly Revenue</span>
          </div>
        </div>
      )}
    </div>
  )
}

function MetricTile({
  label,
  value,
  color,
  appleTheme,
}: {
  label: string
  value: string
  color: string
  appleTheme: boolean
}) {
  return (
    <div
      className={`rounded-lg p-1.5 sm:p-2 text-center transition-all duration-300 animate-scale-in ${
        appleTheme ? 'bg-gray-50' : 'bg-gray-800/50'
      }`}
    >
      <p className={`text-[9px] sm:text-[10px] truncate transition-colors duration-500 ${appleTheme ? 'text-gray-500' : 'text-gray-500'}`}>
        {label}
      </p>
      <p className="text-xs sm:text-sm font-bold transition-colors duration-500" style={{ color }}>
        {value}
      </p>
    </div>
  )
}

function StockChart({
  appleTheme,
  animating,
  mobile,
}: {
  appleTheme: boolean
  animating: boolean
  mobile: boolean
}) {
  const barColor = appleTheme ? 'rgba(52, 199, 89, 0.4)' : 'rgba(34, 197, 94, 0.4)'
  const lineColor = appleTheme ? '#0071e3' : '#60a5fa'
  const gridColor = appleTheme ? '#e5e5e5' : '#374151'
  const textColor = appleTheme ? '#6b7280' : '#6b7280'

  // Revenue data (bars)
  const revenueData = [85, 95, 82, 90, 97, 110, 95, 105, 115, 108, 112, 120]
  const maxRevenue = 130

  // Stock price data (line) - normalized to chart height
  const stockData = [142, 155, 148, 165, 172, 178, 168, 175, 182, 188, 185, 192]
  const minStock = 100
  const maxStock = 200

  const chartHeight = mobile ? 100 : 140
  const chartWidth = mobile ? 260 : 380

  // Create line path
  const linePoints = stockData.map((price, i) => {
    const x = (i / (stockData.length - 1)) * chartWidth
    const y = chartHeight - ((price - minStock) / (maxStock - minStock)) * chartHeight
    return `${x},${y}`
  })
  const linePath = `M ${linePoints.join(' L ')}`

  return (
    <div className="relative">
      {/* Y-axis labels */}
      <div className={`absolute left-0 top-0 h-full flex flex-col justify-between text-[10px] transition-colors duration-500`} style={{ color: textColor }}>
        <span>$200</span>
        <span>$150</span>
        <span>$100</span>
      </div>

      {/* Chart area */}
      <div className="ml-8">
        <svg width="100%" viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="overflow-visible">
          {/* Grid lines */}
          <line x1="0" y1="0" x2={chartWidth} y2="0" stroke={gridColor} strokeWidth="0.5" />
          <line x1="0" y1={chartHeight / 2} x2={chartWidth} y2={chartHeight / 2} stroke={gridColor} strokeWidth="0.5" strokeDasharray="4" />
          <line x1="0" y1={chartHeight} x2={chartWidth} y2={chartHeight} stroke={gridColor} strokeWidth="0.5" />

          {/* Bars (Revenue) */}
          {revenueData.map((value, i) => {
            const barWidth = chartWidth / revenueData.length - 4
            const barHeight = (value / maxRevenue) * chartHeight
            const x = i * (chartWidth / revenueData.length) + 2
            const y = chartHeight - barHeight

            return (
              <rect
                key={i}
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={barColor}
                rx="2"
                className="transition-all duration-500"
                style={{
                  transform: animating ? 'scaleY(1)' : 'scaleY(0)',
                  transformOrigin: 'bottom',
                  transition: `transform 0.5s ease-out ${i * 0.05}s, fill 0.5s`,
                }}
              />
            )
          })}

          {/* Line (Stock Price) */}
          <path
            d={linePath}
            fill="none"
            stroke={lineColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-500"
            style={{
              strokeDasharray: animating ? '0 0' : '1000',
              strokeDashoffset: animating ? '0' : '1000',
              transition: 'stroke-dasharray 1.5s ease-out 0.3s, stroke-dashoffset 1.5s ease-out 0.3s, stroke 0.5s',
            }}
          />

          {/* Line dots */}
          {stockData.map((price, i) => {
            const x = (i / (stockData.length - 1)) * chartWidth
            const y = chartHeight - ((price - minStock) / (maxStock - minStock)) * chartHeight

            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="3"
                fill={lineColor}
                className="transition-all duration-500"
                style={{
                  opacity: animating ? 1 : 0,
                  transition: `opacity 0.3s ease-out ${0.3 + i * 0.1}s, fill 0.5s`,
                }}
              />
            )
          })}
        </svg>

        {/* X-axis labels */}
        <div className={`flex justify-between text-[10px] mt-1 transition-colors duration-500`} style={{ color: textColor }}>
          <span>Jan</span>
          <span>Apr</span>
          <span>Jul</span>
          <span>Oct</span>
        </div>
      </div>
    </div>
  )
}
