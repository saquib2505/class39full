import React from 'react'

const Card = ({ title, description, button, design }) => {
  return (
    <div className={design}>
      <h1>{title}</h1>
      <p>{description}</p>
      
      <button>{button}</button>
      
      
       
      
      </div>
  )
}

export default Card