import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PokeContext } from "../context/Datacontext";
const Navbar = () => {
  const navigate = useNavigate()
  const [name, setname] = useState("");
  const {Pokemon, setPokemon} = useContext(PokeContext)
  function handleSubmit(e) {
    e.preventDefault();
    navigate(`/pokemon/${name.toLowerCase()}`);
  }
  useEffect(() => {
      setPokemon(name)
  }, [name])
  return (
    <>
      <div className="flex flex-col h-24 sticky top-0">
        <div className="h-15 flex items-center justify-around bg-[#273338]">
          <h1 className="text-4xl"><Link to="/">POKEMONS</Link></h1>
          <form onSubmit={handleSubmit}>
          <input
          className="h-7 m-3 bg-yellow-50 text-black rounded-2xl text-[1rem]  text-center"
          placeholder="Enter pokemon name"
          onChange={(e) => setname(e.target.value)}
        />
         <button className="ml-2 text-sm px-4 py-2">
          Search
        </button>
      </form>
        </div>
        <div className="h-15 flex items-center justify-around bg-[#273338] text-xl">
            <span><Link to="/fire">Fire</Link></span>
            <span><Link to="/water">Water</Link></span>
            <span><Link to="/grass">Grass</Link></span>
            <span><Link to="/psychic">Psychic</Link></span>
            <span><Link to="/fairy">Fairy</Link></span>
            <span><Link to="/ghost">Ghost</Link></span>
            <span><Link to="/normal">Normal</Link></span>
            <span><Link to="/ice">Ice</Link></span>
            <span><Link to="/electric">Electric</Link></span>
            <span><Link to="/dark">Dark</Link></span>
            <span><Link to="/flying">Flying</Link></span>
        </div>
      </div>
    </>
  );
};
export default Navbar;
