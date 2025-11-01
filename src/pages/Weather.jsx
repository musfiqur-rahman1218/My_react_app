import React, { useEffect, useState } from 'react';
import sunnyImg from '../assets/sunny.png';
import coldImg from '../assets/cold.png';
import mildImg from '../assets/mild.png';

function Weather() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  // free public API – no key required
  const CITY = 'Dhaka';
  const URL = `https://api.open-meteo.com/v1/forecast?latitude=23.8103&longitude=90.4125&current_weather=true`;

  useEffect(() => {
    fetch(URL)
      .then(res => res.json())
      .then(data => {
        if (data && data.current_weather) {
          const temp = data.current_weather.temperature;
          const condition = data.current_weather.weathercode;
          setWeather({ temp, condition });
        } else {
          setError('Unable to fetch weather data.');
        }
      })
      .catch(() => setError('Unable to fetch weather data.'));
  }, []);

  const getWeatherImage = (temp) => {
    if (temp < 20) return coldImg;
    if (temp >= 20 && temp < 30) return mildImg;
    return sunnyImg;
  };

  return (
    <div className="text-center">
      <h2 className="fw-bold mb-4">Weather in Dhaka</h2>
      {error && <p className="text-danger">{error}</p>}
      {!error && !weather && <p>Loading...</p>}

      {weather && (
        <div className="card bg-secondary text-light mx-auto" style={{ maxWidth: '400px' }}>
          <div className="card-body">
            <h3>Dhaka</h3>
            <img
              src={getWeatherImage(weather.temp)}
              alt="weather icon"
              style={{ width: '120px' }}
            />
            <h4>{Math.round(weather.temp)}°C</h4>
            <p className="text-capitalize">
              {weather.temp < 20
                ? 'Cold and pleasant'
                : weather.temp < 30
                ? 'Mild and warm'
                : 'Sunny and hot'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;
