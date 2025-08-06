//1. import area 
import { useState } from 'react'
import axios from "axios";
import { BASE_URL } from './library/helper';

import './App.css'


//2. function definaction area
function App() {
  //2.1 hook variable / state variable
 
  const [bike_name, setBike_name] = useState('');
  const [bike_modal, setBike_modal] = useState('');
  const [bike_color, setBike_color] = useState('');

  //2.2 function definaction area
  let sendData = async () => {
    console.log(bike_name);
    console.log(bike_modal)
    console.log(bike_color)
    let payload = {
      "data": {
        "bike_name": bike_name,
        "bike_modal": bike_modal,
        "bike_color": bike_color
      }
    };
    console.log(payload);

      const {data} = await axios.post(`${BASE_URL}/api/bikes`, payload, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
  }

    let handlechange = (e) => {
    const { name, value } = e.target;
    
    if (name === "bike_name") setBike_name(value);
    if (name === "bike_modal") setBike_modal(value);
    if (name === "bike_color") setBike_color(value);
  };



  //2.3 return statement


  return (
    <>
      <h1>create operation</h1>
      <input type="text" name="bike_name" placeholder="BikeName" onChange={handlechange}/>
      <input type="button" value="submit" onClick={sendData}/>
      <br/>
      <input name="bike_modal" placeholder="BikeModal" onChange={handlechange}  />
      <br/>
      <input  name="bike_color" placeholder="BikeColor" onChange={handlechange} />
    
      
    
    </>
  )
}

//3. export area
export default App
