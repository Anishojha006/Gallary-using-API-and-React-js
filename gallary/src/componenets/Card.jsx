import React, { useState } from 'react'

const Card = (props) => {
  const [expanded, setexpanded] = useState(false)
  console.log(props.image);
    let clicked;
  return (
    <div className={`card ${expanded ? "expanded":""}`}  onClick={function(e){
    setexpanded(!expanded)
     }}>
      
        <img src={props.image}  alt=""  />
    </div>
  )
}

export default Card