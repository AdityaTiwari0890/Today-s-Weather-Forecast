import Axios from 'axios';

const getWeatherAPI = async (city) => {
    const API_KEY = '';
    const url = ``;
    const response = await Axios.get(url);
    return response.data;
};

export default getWeatherAPI;
