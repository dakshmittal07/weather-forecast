import React, { useEffect, useState } from 'react'
import sunset from "../images/sunset.png";
import sunrise from "../images/sunrise.png";
import humidityLogo from "../images/humidityLogo.svg";
import locationLogo from "../images/locationLogo.svg";
import searchLogo from "../images/searchLogo.svg";
import uvLogo from "../images/uvLogo.svg";
import visibilityLogo from "../images/visibilityLogo.svg";
import windLogo from "../images/windLogo.svg";
import Card from './Card';


const Top = () => {
  const [location,setLocation]=useState('Delhi');
  const [weather,setWeather]=useState(null);
  const [forcast,setForcast]=useState(null);

  const getWeather = async () => {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=c68cecca6ab01e7e58082a564b200701`
    );
    const data = await response.json();
    setWeather(data);
    if(data.cod==="404"){
      setWeather(null);
      setForcast(null);
      alert("Invalid City");  
      return;
    }
  };

  const getforcast=async()=>{
    const response2=await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=c68cecca6ab01e7e58082a564b200701`
    )
    const data2=await response2.json();
    setForcast(data2);
  }
  useEffect(() => {
    getWeather();
    getforcast();
  }, [location]);
  
  const takk=(e)=>{
    
      setLocation(e.target.value);
    
  }

  const bora=(e) => {
    if (e.key === "Enter") {
      setLocation(e.target.value);
  }}
  const sunriset = new Date(weather?.sys?.sunrise * 1000)
  .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const sunsett = new Date(weather?.sys?.sunset * 1000)
  .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const today = new Date();
  const day = today.toLocaleDateString("en-IN", { weekday: "long" });
  const date = today.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  function getDay(dt) {
  return new Date(dt * 1000)
    .toLocaleDateString("en-US", { weekday: "short" });
}

  
  return (
    <>
    <div className='bg-[#0f0f0f] text-white pl-15 pt-3 pb-3 flex justify-between items-center pr-15'>
      <div>
        <h1 className='text-xl '>Hi👋,</h1>
        <p>Good Mornimg </p>
      </div>
      <div className='relative'>
        <div className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 '>
            <img src={searchLogo} onClick={takk} className='w-4 h-4 cursor-pointer' placeholder='icon'/>
        </div>
        <input type='text' onKeyDown={bora}placeholder='Search Your location' className='bg-[#1f1f1f] p-2 rounded-3xl outline-none pl-10 pr-4 text-sm'/>
      </div>
    </div>
    <div className='bg-[#0f0f0f]  min-h-[calc(100vh-50px)] pl-15 pr-15 pt-5 text-white'>
      <div className=' flex justify-between items-center'>
        <div className='bg-[#1f1f1f] w-[47%] h-[45vh] rounded-3xl'>{/*topL*/}
          <div className='flex p-5 justify-between items-center '>
            <div className='bg-[#363636] w-[35%] min-h-24 rounded-3xl flex flex-col items-center justify-center'>
              <img src={locationLogo} className='w-4 h-4'/>
              <h1 className='text-m text-white '>{weather?.name}</h1>
            </div>
            <div className=' w-[35%] min-h-24 rounded-3xl text-white flex flex-col items-center justify-center'>
              <h1 className='text-3xl'>{day}</h1>
              <h3 className='text-1xl'>{date}</h3>
            </div>
          </div>
          <div className='flex justify-between items-center w-full min-h-40 px-8'>
            <div>
              <img className='min-w-[130%]' src={`https://openweathermap.org/img/wn/${weather?.weather[0]?.icon}@2x.png`} alt='image'></img>
            </div>
            <div className=''>
              <div className='p-3'>
                <h1 className='text-3xl text-white'>{(weather?.main?.temp -273.15).toFixed(2)}°C</h1>
                <h2 className='text-2xl text-white'>/ {(weather?.main?.temp_min - 273.15).toFixed(1)}°C</h2>
              </div>
              <div className='p-3'>
                <h1 className='text-sm text-white'>{weather?.weather?.[0]?.description}y</h1>
                <h1 className='text-sm text-white'>Fell like {(weather?.main?.feels_like -273.15).toFixed(2)}°C</h1>
              </div>
            </div>
          </div>
        </div>
        <div className='bg-[#1f1f1f] w-[47%] h-[45vh] rounded-3xl '>{/*topR*/}
          <p className='text-xl p-4'>Today Highlights</p>
          <div>
            <div className=' flex justify-between items-center m-3'>
              <div className='bg-[#363636] min-w-[30%] p-4 pb-5 rounded-2xl flex flex-col items-end'>
                <div className='flex items-center gap-2'>
                  <img src={windLogo} className="w-4 h-4" />
                  <h2 className='text-[20px]'>Wind Speed</h2>
                </div>
                <h2 className='text-[13px]'> {((weather?.wind?.speed)*3.6).toFixed(1)} km/h</h2>
              </div>
              <div className='bg-[#363636] min-w-[30%] p-4 pb-5 rounded-2xl flex flex-col items-end'>
                <div className='flex items-center gap-2'>
                  <img src={humidityLogo} className="w-6 h-6" />
                  <h2 className='text-[20px]'>humidity</h2>
                </div>
                <h2 className='text-[13px]'> {weather?.main?.humidity} %</h2>
              </div>
              <div className='bg-[#363636] min-w-[33%] p-4 pb-5 rounded-2xl '>
                <div className='flex justify-between'>
                  <img src={sunrise} className='max-w-[30%]'/>
                  <div className='flex flex-col justify-center items-end '>
                    <h2 className='text-[20px]'>Sunrise</h2>
                    <h2 className='text-[13px]'> {sunriset}</h2>
                  </div>
                </div>
              </div>
              
            </div>
            <div className=' flex justify-between items-center m-3 mt-8'>
              <div className='bg-[#363636] min-w-[30%] min-h-[80%] p-4 pb-5 rounded-2xl flex flex-col items-end'>
                <div className='flex items-center gap-2'>
                  <img src={uvLogo} className="w-6 h-6" />
                  <h2 className='text-[20px]'>UV Index</h2>
                </div>
                <h2 className='text-[13px]'> 4 uv</h2>
              </div>
              <div className='bg-[#363636] min-w-[30%] p-4 pb-5 rounded-2xl flex flex-col items-end'>
                <div className='flex items-center gap-2'>
                  <img src={visibilityLogo} className="w-6 h-6" />
                  <h2 className='text-[20px]'>Visibility</h2>
                </div>
                <h2 className='text-[13px]'> {(weather?.visibility)/1000} km</h2>
              </div>
              <div className='bg-[#363636] min-w-[33%] p-4 pb-5 rounded-2xl '>
                <div className='flex justify-between'>
                  <img src={sunset} className='max-w-[30%]'/>
                  <div className='flex flex-col justify-center items-end '>
                    <h2 className='text-[20px]'>Sunset</h2>
                    <h2 className='text-[13px]'> {sunsett}</h2>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className='bg-[#1f1f1f] mt-12 w-[100%] h-[30vh] rounded-3xl  flex justify-evenly items-center'>{/*Bottom*/}
        <h2>6 Day Forcast</h2>
          
          <Card temp={forcast?.list?.[0]?.main?.temp} icon={forcast?.list[0]?.weather[0]?.icon} labl="Today" />
          <Card temp={forcast?.list?.[8]?.main?.temp} icon={forcast?.list[8]?.weather[0]?.icon} labl="Tommrow" />
          <Card temp={forcast?.list?.[16]?.main?.temp} icon={forcast?.list[16]?.weather[0]?.icon} labl={getDay(forcast?.list?.[16]?.dt)} />
          <Card temp={forcast?.list?.[24]?.main?.temp} icon={forcast?.list[24]?.weather[0]?.icon} labl={getDay(forcast?.list?.[24]?.dt)} />
          <Card temp={forcast?.list?.[32]?.main?.temp} icon={forcast?.list[32]?.weather[0]?.icon} labl={getDay(forcast?.list?.[32]?.dt)} />
          <Card temp={forcast?.list?.[39]?.main?.temp} icon={forcast?.list[39]?.weather[0]?.icon} labl={getDay(forcast?.list?.[39]?.dt)}/>
          

          

        </div>
      </div>
    </div>
    </>
  )
}

export default Top
