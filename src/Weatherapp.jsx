import React from 'react'
import { useState } from 'react'
import SearchBox from './SearchBox'
import InfoBox from './InfoBox'

const Weatherapp = () => {

    const [Weather, setWeather] = useState({
        City: "Mumbai",
        feels_like: 27.66,
        humidity: 54,
        temp: 26.99,
        tempmax: 26.99,
        tempmin: 26.94,
        weather: "smoke"
    })

    let updateInfo = (newinfo) => {
        setWeather(newinfo)
    }

  return (
    <div style={{textAlign: "center"}}>
        <h1>Search for the Weather</h1>
      <SearchBox updateInfo={updateInfo}/>
      < InfoBox info={Weather}/>
    </div>
  )
}

export default Weatherapp
