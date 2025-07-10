const WeatherRow = ({ data }) => {
    const date = new Date(data.dt_txt).toLocaleDateString("en-GB");
    const tempMax = Math.round(data.main.temp_max - 273.15);
    const tempMin = Math.round(data.main.temp_min - 273.15);
    const condition = data.weather[0].main;

    return (
        <tr>
            <td>{date}</td>
            <td>H: {tempMax}°C - L: {tempMin}°C</td>
            <td>{condition}</td>
        </tr>
    );
};

export default WeatherRow;
