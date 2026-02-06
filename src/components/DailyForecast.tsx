export default function DailyForecast() {
  const dailyData = [
    { day: 'Today', icon: '☀️', low: 23, high: 35 },
    { day: 'Sun', icon: '☀️', low: 24, high: 34 },
    { day: 'Mon', icon: '☀️', low: 24, high: 35 },
    { day: 'Tue', icon: '☀️', low: 25, high: 35 },
    { day: 'Wed', icon: '☀️', low: 25, high: 36 },
    { day: 'Thu', icon: '☀️', low: 26, high: 35 },
    { day: 'Fri', icon: '☀️', low: 25, high: 34 },
    { day: 'Sat', icon: '☀️', low: 24, high: 35 },
    { day: 'Sun', icon: '☀️', low: 24, high: 34 },
    { day: 'Mon', icon: '☀️', low: 25, high: 35 },
  ]

  const getTempPosition = (low: number, high: number, current: number = 32) => {
    const range = high - low
    const position = ((current - low) / range) * 100
    return Math.max(0, Math.min(100, position))
  }

  return (
    <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-lg">📅</span>
        <h2 className="text-lg font-semibold">10-DAY FORECAST</h2>
      </div>
      
      <div className="space-y-3">
        {dailyData.map((item, index) => {
          const tempPosition = getTempPosition(item.low, item.high)
          return (
            <div key={index} className="flex items-center gap-3">
              {/* Day */}
              <div className="w-12 text-sm font-medium">{item.day}</div>
              
              {/* Icon */}
              <div className="text-xl w-8">{item.icon}</div>
              
              {/* Low temp */}
              <div className="w-10 text-sm opacity-90">{item.low}°</div>
              
              {/* Temperature bar */}
              <div className="flex-1 relative h-2 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="absolute h-full bg-gradient-to-r from-orange-400 via-orange-500 to-red-500 rounded-full"
                  style={{ width: '100%' }}
                />
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full border-2 border-blue-600"
                  style={{ left: `${tempPosition}%`, transform: 'translate(-50%, -50%)' }}
                />
              </div>
              
              {/* High temp */}
              <div className="w-10 text-sm text-right">{item.high}°</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
