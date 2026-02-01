import React from 'react'
import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css'


const SearchBox = ({ updateInfo }) => {

    const [City, setCity] = useState("")
    const [Error, setError] = useState(false)
    

    const API_URL = `https://api.openweathermap.org/data/2.5/weather`

    let getWeatherInfo = async() => {
        try {
            let response = await fetch(`${API_URL}?q=${City}&appid=${import.meta.env.VITE_API_KEY}&units=metric`)
            let jsonRes = await response.json();
            console.log(jsonRes)
            let result = {
                City: City,
                temp: jsonRes.main.temp,
                tempmin: jsonRes.main.temp_min,
                tempmax: jsonRes.main.temp_max,
                humidity: jsonRes.main.humidity,
                feels_like: jsonRes.main.feels_like,
                weather: jsonRes.weather[0].description
            }
            console.log(result)
            return result;
        } catch(err) {
            throw err;
        }
    }


    let handeChange = (event) => {
        setCity(event.target.value)
    }

    let handelSub = async(event) => {
        try {
            event.preventDefault();
            console.log(City)
            setCity("")
            let newinfo = await getWeatherInfo();
            updateInfo(newinfo)
        } catch(err) {
            setError(true);
        }
    }

  return (
    <div className='SearchBox'>
        <form action="" onSubmit={handelSub}>
            <TextField id="outlined-basic" label="City name" variant="outlined" required value={City} onChange={handeChange}/>
            <br /><br />
            <Button variant="contained" type="submit">Search</Button>
            {Error && <p style={{color: "red"}}>No such place exist</p>}
        </form>
    </div>
  )
}

export default SearchBox
