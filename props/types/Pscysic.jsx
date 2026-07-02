import React, { useContext } from 'react'
import { DataContext } from '../../context/Datacontext'

const Pscysic = () => {
    const {Name} = useContext(DataContext)
    return (
    <div>
        {
            Name && Name.map((elem,key) => elem.type.includes("psychic")?(
             <div key={key} className='bg-[#618764] flex items-center justify-center flex-col overflow-hidden'>
              <div className=''>
                <img src={elem.img} alt="img" className=''/>
              </div>
              <h1 className='text-black'>{elem.name}</h1>
            </div>
            ):(null))
        }
    </div>
  )
}



export default Pscysic