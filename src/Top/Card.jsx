import React from 'react'
import sunrise from '../images/sunrise.png'
const Card = ({temp,icon,labl}) => {
  return (
    <div className='bg-[#363636] h-[80%] w-[13%] gap-4 rounded-2xl flex flex-col justify-center items-center p-3'>
        <h2 className=''> {labl}</h2>
        <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} className='max-w-[40%]' alt=''></img>
        {/* <img src=`` /> */}
        <h1>{(temp-273.15).toFixed(1)}°C</h1>
    </div>
  )
}

export default Card
