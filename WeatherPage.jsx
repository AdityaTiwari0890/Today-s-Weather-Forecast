import WeatherSummary from "../components/WeatherSummary";
import WeatherRow from "../components/WeatherRow";
import '../App.css';
import { useState } from "react";
import getWeatherAPI from "../api/weatherAPI";

const WeatherPage = () => {
    const [city, setCity] = useState("");
    const [forecast, setForecast] = useState([]);
    const isDay = true;

    const handleInput = (e) => {
        setCity(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await getWeatherAPI(city);

            // Filter forecast: get one record per day (every 8th item ≈ 24 hours)
            const dailyForecasts = data.list.filter((item, index) => index % 8 === 0).slice(0, 3);
            setForecast(dailyForecasts);
        } catch (error) {
            console.error("Error fetching weather:", error);
        }
    };

    return (
        <div className={isDay ? "app light" : "app dark"}>
            <h1 className="ui header">Weather</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="city"
                    placeholder="Enter your city"
                    onChange={handleInput}
                    value={city}
                />
                <button type="submit">Submit</button>
            </form>

            {forecast.length > 0 && (
                <div className="mt-4 p-4 bg-green-100 border border-green-300 rounded">
                    <WeatherSummary data={forecast[0]} />
                    <table className="ui celled table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Temperature</th>
                                <th>Condition</th>
                            </tr>
                        </thead>
                        <tbody>
                            {forecast.map((item, index) => (
                                <WeatherRow key={index} data={item} />
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default WeatherPage;
