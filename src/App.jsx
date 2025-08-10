import { useState, useEffect } from "react";
import weather from "./data/data.json";
import WeatherCard from "./components/WeatherCard";
import SearchBar from "./components/SearchBar";
import Loader from "./components/Loader";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setData(weather);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-500 p-6 flex flex-col items-center">
      <h1 className="text-white text-4xl font-bold mb-8 drop-shadow-lg">
        🌤️ India Weather Dashboard
      </h1>

      <div className="w-full max-w-md mb-8">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>

      <div className="flex flex-wrap justify-center gap-8 max-w-7xl">
        {data
          .filter((item) =>
            item.state.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .map((stateData, index) => (
            <WeatherCard key={index} {...stateData} />
          ))}
      </div>
    </div>
  );
};

export default App;
