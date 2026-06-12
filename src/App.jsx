import React, {useEffect,useState} from 'react'
import Card from './components/Card'



const App = () => {
  let [allProduct, setAllProduct]=useState([])
  useEffect(()=>{
    fetch('https://dummyjson.com/products')
    .then(res => res.json())
    .then(data=>setAllProduct(data.products));

  },[])
  return (
    <>
     <div style={{display:'flex',flexWrap:'wrap', columnGap: "30px"}}>
      {allProduct.map(item=>{
        <Card  title={item.title} description={item.description} buttonText={item.button} design="card2"/>
        return(<Card key={item.id} title={item.title} description={item.description} buttonText={item.button} design="card2"/>)
      })}
    
    </div>
    </>
  )
}

export default App
