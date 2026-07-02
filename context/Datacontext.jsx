import { createContext , useState} from "react";

export const DataContext = createContext();

export const PokeContext = createContext();

export function DataProvider({ children }) {
  const [Name , setName] = useState([]);

  return (
    <DataContext.Provider value={{ Name , setName }}>
      {children}
    </DataContext.Provider>
  );
}

export function Pokeprovider({children}){
  const [Pokemon, setPokemon] = useState(null)
  return (
    <PokeContext.Provider value={{Pokemon, setPokemon}}>
      {children}
    </PokeContext.Provider>
  )
}