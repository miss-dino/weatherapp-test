import HourlyForecast from './HourlyForecast'
import DailyForecast from './DailyForecast'

export default function WeatherScreenShell() {
  return (
    <div className="bg-gradient-to-b from-blue-400 via-blue-500 to-blue-600 text-white min-h-screen">
      {/* Status Bar Placeholder */}
      <div className="flex justify-between items-center px-6 pt-2 pb-1 text-sm">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-3 border border-white rounded-sm"></div>
          <div className="w-4 h-2 border border-white rounded-sm"></div>
          <div className="w-6 h-3 border border-white rounded-sm"></div>
        </div>
      </div>

      {/* Main Weather Display */}
      <div className="px-6 py-8 text-center relative">
        {/* Location */}
        <div className="mb-2">
          <h1 className="text-3xl font-semibold">My Location</h1>
          <p className="text-lg opacity-90 mt-1">TANGERANG</p>
        </div>

        {/* Temperature */}
        <div className="my-8">
          <div className="text-8xl font-light">32°</div>
          <p className="text-2xl mt-2 opacity-95">Sunny</p>
          <p className="text-lg mt-2 opacity-90">H:35° L:23°</p>
        </div>

        {/* Weather Summary */}
        <div className="mt-6 mb-4 px-4">
          <p className="text-base opacity-90 leading-relaxed">
            Sunny conditions will continue all day. Wind gusts are up to 11 km/h.
          </p>
        </div>
      </div>

      {/* Hourly Forecast */}
      <div className="px-4 mb-6">
        <HourlyForecast />
      </div>

      {/* 10-Day Forecast */}
      <div className="px-4 pb-8">
        <DailyForecast />
      </div>
    </div>
  )
}
