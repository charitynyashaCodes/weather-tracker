import {
  clear,
  clouds,
  mist,
  rain,
  thunder,
  noResult,
  thunderRain,
  snow,
  moderateHeavyRain,
} from "./assets";
import "./index.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faMagnifyingGlass,
  faDroplet,
  faWind,faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import axios from "axios";
import Hourlyforecast from "./components/Hourlyforecast";
import { hourlyData } from "./constants";
import "../src/components/Hourlyforecast.css";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const api_key = "3abe60602c764ea59b5151035250807";
  const api_url = "http://api.weatherapi.com/v1//forecast.json";

  const handlekeyPress = (e) => {
    if (e.key === "Enter") {
      fetchData();
    }
  };

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${api_url}?key=${api_key}&q=${city}&days=1`
      );
      console.log(response.data.forecast.forecastday[0].hour);
      setWeatherData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  {
    /*const search = async (city) =>{
  try{
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_APP_ID}`
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
  }catch{

  }
 }
useEffect(()=>{
  search("paris")
},[])*/
  }
  return (
    <>
      <div className="bg-purple-300 min-h-screen flex items-center justify-center">
        {/*weather cardbody */}
        <div className="bg-black p-[40px] rounded flex flex-col items-center justify-center shadow-[4px_4px_2px_0px_gray]">
          {/* weather input and search bar*/}
          <div className="flex gap-5">
            <div className="bg-white rounded-xl p-[4px]">
              <input
                type="text"
                placeholder="Enter Your City"
                onKeyUp={handlekeyPress}
                onChange={(e) => setCity(e.target.value)}
                value={city}
                className=" focus:outline-none border-none w-full"
              />
            </div>
            <span className="bg-white px-4 py-2 rounded-full">
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className="text-black"
              />
            </span>
          </div>
          {weatherData && (
            <>
              {/*weather display */}
              <div className="flex flex-col items-center justify-center mt-4 ">
                <h2 className="text-white text-xl font-bold text-w">
                  {weatherData.location.name}
                </h2>
                <img
                  src={weatherData.current.condition.icon}
                  alt="weather-icon"
                  className="py-5"
                />
                <p className="text-white text-3xl font-bold">
                  {weatherData.current.temp_c}°C
                </p>
                <p className="text-white text-sm">
                  {weatherData.current.condition.text}
                </p>
              </div>
              {/*temp description display */}
              <div className="flex items-center justify-between gap-8 text-white text-sm mt-5 font-semibold">
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faWind} />
                  <p>11km/hr</p>
                </div>
                <div className="flex items-center gap-2 ">
                  <FontAwesomeIcon icon={faDroplet} />
                  <p>02%</p>
                </div>
                <div className="flex items-center gap-2">
                  <Icon icon="material-symbols:sunny-rounded" className="" />
                  <p>8hr</p>
                </div>
              </div>
           
              <div className="flex  gap-2 mt-5 relative p-6">
<div
                className="flex items-center gap-2 overflow-x-auto scrollbar-hide max-w-[600px] mt-5 "
                style={{ scrollBehavior: "smooth" }}
              >
                <Hourlyforecast
                  hourlyData={weatherData.forecast.forecastday[0].hour}
                />
               
              </div>
                <button className="text-white w-4 h-4 absolute left-0 top-1/2 transform -translate-y-1/2">
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>
                <button className="text-white w-4 h-4 right-0 absolute top-1/2 transform -translate-y-1/2">
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </div>
             
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
