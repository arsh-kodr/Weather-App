import { useState } from "react";

const WeatherCard = ({ state, tempC, tempF, icon, condition, humidity, wind }) => {
  const [celcius, setCelcius] = useState(true);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center gap-4 w-64 hover:shadow-xl transition-shadow duration-300">
      <div className="text-5xl">{icon}</div>
      <h2 className="text-xl font-semibold">{state}</h2>
      <p className="text-gray-500">{condition}</p>

      <div className="flex items-center gap-3">
        <span className="text-4xl font-bold text-blue-600">
          {celcius ? `${tempC}°C` : `${tempF}°F`}
        </span>
        <button
          onClick={() => setCelcius(!celcius)}
          className="px-3 py-1 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600"
        >
          Convert
        </button>
      </div>

      <div className="flex justify-between w-full text-gray-600 text-sm">
        <div className="flex flex-col items-center">
          <span className="font-medium">{humidity}%</span>
          <span>Humidity</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-medium">{wind} km/h</span>
          <span>Wind</span>
        </div>
      </div>
    </div>
  );
};
export default WeatherCard;
