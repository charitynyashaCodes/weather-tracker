import React from 'react'

const Hourlyforecast = ({hourlyData}) => {
  return (
    hourlyData.map((hour,index) => (
    <div className="bg-gray-900 flex flex-col justify-between items-center text-white text-md px-6 py-6  rounded flex-shrink-0 ">
        <img src={hour.condition.icon} alt="weather-icon" />
        <p>{new Date(hour.time).getHours()}:00</p>
        <p className="text-lg">{hour.temp_c}°C</p>
      </div>
    ))
   
  )
}

export default Hourlyforecast