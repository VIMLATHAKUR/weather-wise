export default function WeatherCard({ data }) {
    return (
      <div className="card">
        <h2>{data.name}</h2>
        <p>{data.weather[0].description}</p>
        <h3>{data.main.temp}°C</h3>
        <p>Humidity: {data.main.humidity}%</p>
      </div>
    );
  }
  