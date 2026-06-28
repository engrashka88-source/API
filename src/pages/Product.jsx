import axios from "axios"
import { useState } from "react"
import { useEffect } from "react"



function Product(){
  const [abdi, setProduct] = useState([])

 const getApdi = ()=>{
  axios.get("https://api.escuelajs.co/api/v1/products").then((res)=>{
    setProduct(res.data)
  }).catch((err)=>{
    console.log(err)
  })
 }

  useEffect(()=>{
  getApdi()
 }, [])


  return(
    <>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
  {abdi.map((item) => {
    return (
      <div className="bg-white rounded-lg shadow-lg p-4">
        
        <img
          src={item.images}
          alt={item.title}
          className="w-full h-40 object-contain"
        />

        <h1 className="font-bold mt-3 text-sm">
          {item.title}
        </h1>

        <h2 className="text-green-600 font-bold mt-2">
          ${item.price}
        </h2>
       
      </div>
    );
  })}
</div>
    
   
    </>
  )
}


export default Product