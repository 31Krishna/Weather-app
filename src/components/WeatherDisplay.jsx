function WeatherDisplay({ weatherData, loading, error }) {
  if (loading)
    return <p className="text-lg text-center mt-4">Loading...</p>;
  if (error)
    return <p className="text-red-500 text-center mt-4">{error}</p>;
  if (!weatherData) return null;

  return (
    <div
      className="bg-white text-gray-800 
                 p-4 sm:p-6 md:p-8 
                 rounded-2xl shadow-lg 
                 w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg 
                 text-center mx-auto my-4"
    >
      <h2 className="text-lg sm:text-xl md:text-2xl font-semibold">
        {weatherData.name}
      </h2>

      <p className="text-3xl sm:text-4xl md:text-5xl font-bold my-2">
        {Math.round(weatherData.main.temp)}°C
      </p>

      <p className="text-sm sm:text-md md:text-lg">
        {weatherData.weather[0].main}
      </p>

      <p className="text-xs sm:text-sm md:text-md">
        Humidity: {weatherData.main.humidity}%
      </p>
    </div>
  );
}

export default WeatherDisplay;
