import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Beta from '../props/Beta'
import Navbar from '../props/Navbar'
import Dark from '../props/types/Dark'
import Pscysic from '../props/types/Pscysic'
import Fire from '../props/types/Fire'
import Water from '../props/types/Water'
import Poision from '../props/types/Poision'
import Plant from '../props/types/Plant'
import Ice from '../props/types/Ice'
import Normal from '../props/types/Noraml'
import Electric from '../props/types/Electric'
import Ghost from '../props/types/Ghost'
import Fairy from '../props/types/Fairy'
import Flying from '../props/types/Flying'
import Pokemon from '../props/Pokemon'
const App = () => {
return (
  <div className='text-3xl bg- text-amber-50'>
    <BrowserRouter>
    <Navbar />
       <Routes>
         <Route path="/" element={<Beta />} />
         <Route path="/pokemon/:name" element={<Pokemon />} />
         <Route path="/fire" element={<Fire />} />
         <Route path="/water" element={<Water />} />
         <Route path="/poision" element={<Poision />} />
         <Route path="/psychic" element={<Pscysic />} />
         <Route path="/grass" element={<Plant/>} />
         <Route path="/ice" element={<Ice />} />
         <Route path="/normal" element={<Normal />} />
         <Route path="/dark" element={<Dark />} />
         <Route path="/electric" element={<Electric />} />
         <Route path="/ghost" element={<Ghost />} />
         <Route path="/fairy" element={<Fairy />} />
         <Route path="/flying" element={<Flying />} />
      </Routes>
    </BrowserRouter>
  </div>
  )
}

export default App