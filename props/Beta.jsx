import React from 'react'
import { useState,useEffect } from 'react'
import { useContext } from "react";
import { DataContext } from "../context/Datacontext";
const Beta = () => {
  let [data, setdata] = useState([])
  const { Name, setName } = useContext(DataContext);
  useEffect(() => {
   async function Data(){
   const response=  await fetch("https://pokeapi.co/api/v2/pokemon?limit=10000")
   const char = await response.json();

   const data2 = await Promise.all(
     char.results.map(async(item) => {
       const res = await fetch(item.url);
       const film = await res.json();
       return {
         name: film.species.name,
         img:film.sprites.other.home.front_default,
         type:film.types.map((item) => item.type.name)
       };
      })
    );
    setdata(data2)
    setName(data2)
  }
Data()
}, [])
  return (
    <div className=' bg-[#2B5748] flex items-center justify-center'>
      <div className=' m-7 w-[90%]'>
            <div className='cards-content  grid [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))] gap-3 '>
        {
          data.map((elem, key)=>(
            <div key={key} className='bg-[#618764] flex items-center justify-center flex-col overflow-hidden rounded-4xl'>
              <div className=''>
                <img src={elem.img} alt="img" className=''/>
              </div>
              <h1 className='text-[#273338]'>{elem.name}</h1>
            </div>
          ))
        }
     </div>
      </div>
    </div>
  )
}

export default Beta