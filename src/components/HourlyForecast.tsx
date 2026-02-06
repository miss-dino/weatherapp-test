export default function HourlyForecast() {
  const hourlyData = [
    { time: '4PM', icon: '☀️', temp: '34°' },
    { time: '5PM', icon: '☀️', temp: '32°' },
    { time: '5:46PM', icon: '🌅', temp: 'Sunset', isSunset: true },
    { time: '6PM', icon: '🌙☁️', temp: '31°' },
    { time: '7PM', icon: '🌙☁️', temp: '29°' },
  ]

  return (
    <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
      <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-2">
        {hourlyData.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center min-w-[60px] flex-shrink-0"
          >
            <span className="text-sm opacity-90 mb-2">{item.time}</span>
            <span className="text-2xl mb-2">{item.icon}</span>
            <span className={`text-base ${item.isSunset ? 'opacity-80' : ''}`}>
              {item.temp}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
