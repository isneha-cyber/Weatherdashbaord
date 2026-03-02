import React, { useState, useEffect } from 'react';
import { 
  Cloud, 
  CloudRain, 
  Sun, 
  CloudSnow, 
  Wind, 
  Droplets, 
  Eye, 
  MapPin, 
  Settings, 
  Moon, 
  Search, 
  ChevronRight,
  Thermometer,
  Sunrise,
  Sunset,
  Navigation,
  CloudSun,
  Umbrella
} from 'lucide-react';

const WeatherDashboard = () => {
  const [activeTab, setActiveTab] = useState('next7days');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [unit, setUnit] = useState('celsius');
  const [darkMode, setDarkMode] = useState(true);
  const [currentLocation, setCurrentLocation] = useState({
    city: 'Seattle',
    country: 'Australia',
    lat: -33.8688,
    lon: 151.2093
  });

  // Mock weather data - in real app, replace with API calls
  const [weatherData, setWeatherData] = useState({
    current: {
      temp: 16,
      feels_like: 15,
      humidity: 58,
      wind_speed: 5,
      wind_direction: 'NE',
      pressure: 1013,
      uv_index: 4,
      visibility: 10,
      sunrise: '6:05 AM',
      sunset: '8:18 PM',
      condition: 'partlyCloudy',
      description: 'Partly Cloudy',
      time: '11:42 PM',
      high: 18,
      low: 8
    },
    hourly: [
      { time: '10AM', temp: 15, chance: 20, condition: 'partlyCloudy' },
      { time: '11AM', temp: 16, chance: 45, condition: 'cloudy' },
      { time: '12PM', temp: 16, chance: 70, condition: 'rainy' },
      { time: '1PM', temp: 17, chance: 85, condition: 'rainy' },
      { time: '2PM', temp: 18, chance: 60, condition: 'partlyCloudy' },
      { time: '3PM', temp: 17, chance: 35, condition: 'partlyCloudy' },
      { time: '4PM', temp: 16, chance: 20, condition: 'sunny' },
      { time: '5PM', temp: 15, chance: 10, condition: 'sunny' },
    ],
    daily: [
      { day: 'Monday', date: 'Feb 12', temp: 16, high: 18, low: 8, condition: 'partlyCloudy', wind: '5 km/h', humidity: '58%' },
      { day: 'Tuesday', date: 'Feb 13', temp: 10, high: 12, low: 6, condition: 'cloudy', wind: '8 km/h', humidity: '65%' },
      { day: 'Wednesday', date: 'Feb 14', temp: 15, high: 17, low: 10, condition: 'sunny', wind: '4 km/h', humidity: '55%' },
      { day: 'Thursday', date: 'Feb 15', temp: 11, high: 13, low: 7, condition: 'rainy', wind: '12 km/h', humidity: '75%' },
      { day: 'Friday', date: 'Feb 16', temp: 18, high: 20, low: 12, condition: 'sunny', wind: '6 km/h', humidity: '50%' },
      { day: 'Saturday', date: 'Feb 17', temp: 12, high: 14, low: 8, condition: 'partlyCloudy', wind: '7 km/h', humidity: '60%' },
      { day: 'Sunday', date: 'Feb 18', temp: 10, high: 12, low: 6, condition: 'cloudy', wind: '9 km/h', humidity: '68%' },
    ]
  });

  const cities = [
    { name: 'California', country: 'US', temp: 29, condition: 'Sunny', lat: 36.7783, lon: -119.4179 },
    { name: 'Beijing', country: 'China', temp: 13, condition: 'Cloudy', lat: 39.9042, lon: 116.4074 },
    { name: 'Jerusalem', country: 'Israel', temp: 31, condition: 'Sunny', lat: 31.7683, lon: 35.2137 },
    { name: 'London', country: 'UK', temp: 8, condition: 'Rainy', lat: 51.5074, lon: -0.1278 },
    { name: 'Tokyo', country: 'Japan', temp: 12, condition: 'Partly Cloudy', lat: 35.6762, lon: 139.6503 },
  ];

  const getWeatherIcon = (condition, size = 'w-12 h-12') => {
    const iconClass = `${size} transition-transform hover:scale-110`;
    
    switch (condition?.toLowerCase()) {
      case 'sunny':
      case 'clear':
        return <Sun className={`${iconClass} text-yellow-400`} />;
      case 'partlycloudy':
        return <CloudSun className={`${iconClass} text-gray-300`} />;
      case 'cloudy':
        return <Cloud className={`${iconClass} text-gray-400`} />;
      case 'rainy':
      case 'rain':
        return <CloudRain className={`${iconClass} text-blue-400`} />;
      case 'snow':
        return <CloudSnow className={`${iconClass} text-blue-100`} />;
      default:
        return <Sun className={`${iconClass} text-yellow-400`} />;
    }
  };

  const convertTemp = (temp, toUnit = unit) => {
    if (toUnit === 'fahrenheit') {
      return Math.round((temp * 9/5) + 32);
    }
    return temp;
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsLoading(true);
    // In a real app, you would call your weather API here
    setTimeout(() => {
      setCurrentLocation({
        city: searchQuery,
        country: 'Search Result',
        lat: 0,
        lon: 0
      });
      setIsLoading(false);
    }, 1000);
  };

  const handleCityClick = (city) => {
    setCurrentLocation(city);
    // In a real app, fetch weather for this city
  };

  const toggleUnit = () => {
    setUnit(unit === 'celsius' ? 'fahrenheit' : 'celsius');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const getWindDirection = (deg) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return directions[Math.round(deg / 45) % 8];
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-blue-50 via-white to-blue-100'} text-${darkMode ? 'white' : 'gray-900'} p-4 md:p-8`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <button className={`p-2 hover:${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-lg transition-all active:scale-95`}>
                <div className="grid grid-cols-3 gap-1">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className={`w-1 h-1 ${darkMode ? 'bg-white' : 'bg-gray-600'} rounded-full`} />
                  ))}
                </div>
              </button>
              <button className={`p-2 hover:${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-lg transition-all active:scale-95`}>
                <div className={`w-5 h-5 ${darkMode ? 'bg-white' : 'bg-gray-600'} rounded-full`} />
              </button>
            </div>
            <button className={`flex items-center gap-2 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} px-4 py-2 rounded-lg transition-all hover:scale-105 active:scale-95`}>
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{currentLocation.city}, {currentLocation.country}</span>
            </button>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <form onSubmit={handleSearch} className="flex-1 md:flex-none">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search city..."
                  className={`w-full md:w-64 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} px-4 pl-10 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              </div>
            </form>
            <button 
              onClick={toggleUnit}
              className={`p-2 hover:${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-lg transition-all active:scale-95`}
            >
              °{unit === 'celsius' ? 'C' : 'F'}
            </button>
            <button 
              onClick={toggleDarkMode}
              className={`p-2 hover:${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-lg transition-all active:scale-95`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className={`p-2 hover:${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-lg transition-all active:scale-95`}>
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full cursor-pointer hover:scale-110 transition-transform" />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-6 border-b border-gray-700">
          {['today', 'tomorrow', 'next7days'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 px-1 capitalize transition-all ${activeTab === tab ? `text-${darkMode ? 'white' : 'blue-600'} border-b-2 border-blue-400` : `text-${darkMode ? 'gray-400' : 'gray-500'} hover:text-${darkMode ? 'white' : 'gray-900'}`}`}
            >
              {tab.replace('7', '7 ')}
            </button>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Week Forecast */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Weather Card */}
            <div className={`${darkMode ? 'bg-gradient-to-br from-blue-900 to-blue-700' : 'bg-gradient-to-br from-blue-500 to-blue-300'} rounded-3xl p-6 shadow-xl`}>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h2 className="text-xl font-semibold">{weatherData.current.time}</h2>
                    <span className="text-sm opacity-75">• Real-time</span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
                    <div className="flex items-center gap-4">
                      <div className="text-6xl font-light">
                        {convertTemp(weatherData.current.temp)}°
                      </div>
                      {getWeatherIcon(weatherData.current.condition, 'w-24 h-24')}
                    </div>
                    
                    <div className="space-y-2">
                      <div className="text-lg">{weatherData.current.description}</div>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Thermometer className="w-4 h-4" />
                          <span>Feels like {convertTemp(weatherData.current.feels_like)}°</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Umbrella className="w-4 h-4" />
                          <span>UV: {weatherData.current.uv_index}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className={`${darkMode ? 'bg-blue-800' : 'bg-blue-400/30'} p-3 rounded-xl`}>
                      <div className="flex items-center gap-2 mb-1">
                        <Wind className="w-4 h-4" />
                        <span className="font-medium">Wind</span>
                      </div>
                      <div>{weatherData.current.wind_direction} {weatherData.current.wind_speed} km/h</div>
                    </div>
                    
                    <div className={`${darkMode ? 'bg-blue-800' : 'bg-blue-400/30'} p-3 rounded-xl`}>
                      <div className="flex items-center gap-2 mb-1">
                        <Droplets className="w-4 h-4" />
                        <span className="font-medium">Humidity</span>
                      </div>
                      <div>{weatherData.current.humidity}%</div>
                    </div>
                    
                    <div className={`${darkMode ? 'bg-blue-800' : 'bg-blue-400/30'} p-3 rounded-xl`}>
                      <div className="flex items-center gap-2 mb-1">
                        <Sunrise className="w-4 h-4" />
                        <span className="font-medium">Sunrise</span>
                      </div>
                      <div>{weatherData.current.sunrise}</div>
                    </div>
                    
                    <div className={`${darkMode ? 'bg-blue-800' : 'bg-blue-400/30'} p-3 rounded-xl`}>
                      <div className="flex items-center gap-2 mb-1">
                        <Sunset className="w-4 h-4" />
                        <span className="font-medium">Sunset</span>
                      </div>
                      <div>{weatherData.current.sunset}</div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 md:mt-0 md:pl-6 border-t md:border-t-0 md:border-l border-blue-300/30 pt-6 md:pt-0 md:pl-6">
                  <div className="text-right">
                    <div className="text-2xl font-semibold">
                      H: {convertTemp(weatherData.current.high)}° 
                      <span className="text-lg opacity-75 ml-2">
                        L: {convertTemp(weatherData.current.low)}°
                      </span>
                    </div>
                    <button 
                      onClick={toggleUnit}
                      className="mt-2 text-sm opacity-75 hover:opacity-100 transition-opacity"
                    >
                      Switch to °{unit === 'celsius' ? 'F' : 'C'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Hourly Forecast */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl p-6 shadow-lg`}>
              <h3 className="text-lg font-semibold mb-4">Hourly Forecast</h3>
              <div className="flex overflow-x-auto pb-4 space-x-4 scrollbar-hide">
                {weatherData.hourly.map((hour, idx) => (
                  <div 
                    key={idx} 
                    className={`flex-shrink-0 w-32 ${darkMode ? 'bg-gray-750 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} rounded-2xl p-4 transition-all hover:scale-105 cursor-pointer`}
                  >
                    <div className="text-center">
                      <div className="text-sm mb-2">{hour.time}</div>
                      <div className="flex justify-center mb-2">
                        {getWeatherIcon(hour.condition, 'w-10 h-10')}
                      </div>
                      <div className="text-xl font-light mb-1">
                        {convertTemp(hour.temp)}°
                      </div>
                      <div className="text-xs opacity-75">
                        {hour.chance}% rain
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Forecast */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl p-6 shadow-lg`}>
              <h3 className="text-lg font-semibold mb-4">7-Day Forecast</h3>
              <div className="space-y-3">
                {weatherData.daily.map((day, idx) => (
                  <div 
                    key={idx}
                    className={`flex items-center justify-between p-4 ${darkMode ? 'bg-gray-750 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} rounded-xl transition-all hover:scale-[1.02] cursor-pointer`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-20">
                        <div className="font-medium">{day.day}</div>
                        <div className="text-sm opacity-75">{day.date}</div>
                      </div>
                      {getWeatherIcon(day.condition, 'w-10 h-10')}
                      <div className="text-sm">
                        <div className="flex items-center gap-1">
                          <Wind className="w-3 h-3" />
                          {day.wind}
                        </div>
                        <div className="flex items-center gap-1">
                          <Droplets className="w-3 h-3" />
                          {day.humidity}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-light">
                        {convertTemp(day.temp)}°
                      </div>
                      <div className="text-sm opacity-75">
                        H: {convertTemp(day.high)}° L: {convertTemp(day.low)}°
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Section */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl p-6 shadow-lg`}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                <h3 className="text-lg font-semibold">Weather Map</h3>
                <button className={`text-sm ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} flex items-center gap-1 transition-colors`}>
                  View wide map
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className={`relative ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-2xl h-64 md:h-80 overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {/* Map markers */}
                    {cities.map((city, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleCityClick(city)}
                        className={`absolute ${city.name === currentLocation.city ? 'scale-125' : ''}`}
                        style={{
                          left: `${30 + idx * 15}%`,
                          top: `${20 + idx * 12}%`,
                        }}
                      >
                        <div className={`w-4 h-4 ${city.name === currentLocation.city ? 'bg-yellow-400 ring-2 ring-yellow-400/50' : 'bg-white'} rounded-full transition-all hover:scale-125`}>
                          <div className={`absolute top-6 left-0 ${darkMode ? 'bg-gray-800' : 'bg-white'} px-3 py-2 rounded-lg text-xs whitespace-nowrap shadow-lg ${city.name === currentLocation.city ? 'block' : 'hidden'}`}>
                            {city.name} {getWeatherIcon(city.condition, 'w-4 h-4 inline ml-1')}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Info Card */}
                <div className={`absolute bottom-4 left-4 ${darkMode ? 'bg-gray-900' : 'bg-white'} ${darkMode ? 'text-white' : 'text-gray-900'} rounded-2xl p-4 max-w-xs shadow-xl`}>
                  <div className="flex items-center gap-3 mb-3">
                    <Navigation className="w-5 h-5 text-blue-400" />
                    <div>
                      <div className="font-medium">Interactive Map</div>
                      <div className="text-sm opacity-75">Click markers for city info</div>
                    </div>
                  </div>
                  <p className="text-sm mb-3">Explore real-time weather patterns, wind directions, and temperature gradients across the globe.</p>
                  <button className={`${darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'} text-white px-4 py-2 rounded-lg text-sm w-full transition-colors flex items-center justify-center gap-2`}>
                    <Eye className="w-4 h-4" />
                    Explore Full Map
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Forecast Toggle */}
            <div className={`flex gap-2 ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} rounded-xl p-1`}>
              <button className={`flex-1 ${darkMode ? 'bg-blue-600' : 'bg-blue-500'} text-white px-4 py-2 rounded-lg text-sm font-medium transition-all active:scale-95`}>
                Forecast
              </button>
              <button className={`flex-1 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} px-4 py-2 rounded-lg text-sm transition-colors`}>
                Air Quality
              </button>
              <button className={`flex-1 ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} px-4 py-2 rounded-lg text-sm transition-colors`}>
                Satellite
              </button>
            </div>

            {/* Precipitation Chart */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl p-6 shadow-lg`}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Precipitation</h3>
                <span className="text-sm opacity-75">Next 24 hours</span>
              </div>
              <div className="space-y-4">
                {weatherData.hourly.slice(0, 6).map((hour, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <span className="text-sm w-12">{hour.time}</span>
                    <div className="flex-1">
                      <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-3 overflow-hidden`}>
                        <div 
                          className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${hour.chance}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 w-20">
                      <span className="text-sm w-8 text-right">{hour.chance}%</span>
                      {getWeatherIcon(hour.condition, 'w-5 h-5')}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-gray-700/30">
                <div className="flex justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Umbrella className="w-4 h-4 text-blue-400" />
                    <span>Total precipitation: 0.8 in</span>
                  </div>
                  <div className="opacity-75">Last updated: 10 min ago</div>
                </div>
              </div>
            </div>

            {/* Other Cities */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl p-6 shadow-lg`}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Global Cities</h3>
                <button className={`text-sm ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} flex items-center gap-1 transition-colors`}>
                  View All
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3">
                {cities.map((city, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleCityClick(city)}
                    className={`w-full flex items-center justify-between p-3 ${darkMode ? 'bg-gray-750 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} rounded-xl transition-all ${city.name === currentLocation.city ? 'ring-2 ring-blue-400' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      {getWeatherIcon(city.condition, 'w-12 h-12')}
                      <div className="text-left">
                        <div className="font-medium">{city.name}</div>
                        <div className="text-xs opacity-75">{city.country}</div>
                        <div className="text-xs opacity-75">{city.condition}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-light">
                        {convertTemp(city.temp)}°
                      </div>
                      <div className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Click to view
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Weather Details */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl p-6 shadow-lg`}>
              <h3 className="text-lg font-semibold mb-4">Weather Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className={`${darkMode ? 'bg-gray-750' : 'bg-gray-100'} p-3 rounded-xl`}>
                  <div className="text-sm opacity-75 mb-1">Visibility</div>
                  <div className="text-xl font-semibold">{weatherData.current.visibility} km</div>
                </div>
                <div className={`${darkMode ? 'bg-gray-750' : 'bg-gray-100'} p-3 rounded-xl`}>
                  <div className="text-sm opacity-75 mb-1">Pressure</div>
                  <div className="text-xl font-semibold">{weatherData.current.pressure} hPa</div>
                </div>
                <div className={`${darkMode ? 'bg-gray-750' : 'bg-gray-100'} p-3 rounded-xl`}>
                  <div className="text-sm opacity-75 mb-1">Dew Point</div>
                  <div className="text-xl font-semibold">{convertTemp(8)}°</div>
                </div>
                <div className={`${darkMode ? 'bg-gray-750' : 'bg-gray-100'} p-3 rounded-xl`}>
                  <div className="text-sm opacity-75 mb-1">Moon Phase</div>
                  <div className="text-xl font-semibold">Waxing</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Loading Overlay */}
        {isLoading && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-gray-800 p-8 rounded-2xl flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin" />
              <div>Loading weather data...</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherDashboard;