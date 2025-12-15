🌦️ Weather Forecast App

A full-stack Weather Forecast Application built using React for the frontend and Express.js (Node.js) for the backend. The app fetches real-time weather data using a third-party Weather API and displays current weather conditions for any searched city.

🚀 Features

🌍 Search weather by city name

🌡️ Real-time temperature, humidity & weather condition

☁️ Dynamic weather icons

🔐 Secure API key handling using backend

⚡ Fast and responsive UI

🌐 REST API integration

🛠️ Tech Stack
Frontend

React.js

Axios

CSS / Bootstrap

Backend

Node.js

Express.js

Axios

dotenv

API

OpenWeatherMap API (or any weather API)

📁 Project Structure
weather-forecast-app/
│
├── client/                # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/                # Express backend
│   ├── index.js
│   ├── routes/
│   └── package.json
│
├── .env
└── README.md

🔑 API Key Setup

Create an account on OpenWeatherMap

Generate your API key

Create a .env file in the server directory:

API_KEY=your_api_key_here
PORT=5000


⚠️ Never expose your API key in frontend code

▶️ How to Run the Project
1️⃣ Clone the Repository
git clone https://github.com/your-username/weather-forecast-app.git
cd weather-forecast-app

2️⃣ Start Backend (Express Server)
cd server
npm install
npm start


Server runs on:
http://localhost:5000

3️⃣ Start Frontend (React App)
cd client
npm install
npm start


Frontend runs on:
http://localhost:3000

🔄 API Endpoint (Backend)
GET /weather?city=London


Response Example:

{
  "temperature": 28,
  "humidity": 65,
  "description": "clear sky"
}

📸 Screenshots

(Add screenshots of your app UI here)

🌱 Future Enhancements

📅 7-day weather forecast

📍 Location-based weather detection

🌙 Dark mode

📊 Weather charts

📜 License

This project is licensed under the MIT License.

🙌 Author

Aditya Tiwari
B.Tech CSE (Data Science)
GitHub: (https://github.com/AdityaTiwari0890/Today-s-Weather-Forecast)
