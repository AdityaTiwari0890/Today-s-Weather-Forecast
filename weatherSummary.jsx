const WeatherSummary = ({ data }) => {
    const temp = Math.round(data.main.temp - 273.15);
    const condition = data.weather[0].main;
    return (
        <h2 className="ui header">{temp}°C | {condition}</h2>
    );
};

export default WeatherSummary;
