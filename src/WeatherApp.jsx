import SearchBox from './SearchBox.jsx';
import InfoBox from './InfoBox.jsx';
import { useState } from "react";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Weather App by Snehal</h2>

      <SearchBox 
        updateInfo={updateInfo} 
        setLoading={setLoading} 
        setError={setError}
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {weatherInfo && <InfoBox info={weatherInfo} />}
    </div>
  );
}