function ForecastDisplay({ forecast }) {
  if (!forecast) return null;

  const dailyForecast = forecast.list.filter(item =>
    item.dt_txt.includes("12:00:00")
  );

  // Calculate number of columns: show all cards in one row on small screens
  const columns = dailyForecast.length;

  return (
    <div
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      className="mt-6 grid gap-4 w-full max-w-full mx-auto px-2 overflow-hidden"
    >
      {dailyForecast.map((day, idx) => (
        <div
          key={idx}
          className="bg-white text-gray-800 p-4 rounded-xl shadow-md text-center"
        >
          {/* Day Name */}
          <p className="font-semibold text-xs sm:text-sm md:text-base truncate">
            {new Date(day.dt_txt).toLocaleDateString("en-US", {
              weekday: "short",
            })}
          </p>

          {/* Temperature */}
          <p className="text-base sm:text-lg md:text-xl font-bold my-1 truncate">
            {Math.round(day.main.temp)}°C
          </p>

          {/* Weather Condition */}
          <p className="text-xs sm:text-sm md:text-base truncate">
            {day.weather[0].main}
          </p>
        </div>
      ))}
    </div>
  );
}
