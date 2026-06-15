import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Card from './componenets/Card';

const App = () => {
  const [allimages, setallimages] = useState([]);
   

 useEffect(function(){
   let responses = axios.get('https://api.unsplash.com/photos?per_page=200&client_id=fmg_A_MpNjoQG9muJk8lvS99pPZY0KKFEuwb_5LSTOU');
  responses.then((res)=>{
    setallimages(res.data);
  })  
 },[])
  return (
    <div className='main'>
      <h1>My Photo Gallary</h1>
 <div className='componenet'>
   {allimages.map((e)=>{
    console.log(e.urls.full);
    
    return <Card  image={e.urls.full}/>
  })}
 </div>
    </div>
  )
}
export default App