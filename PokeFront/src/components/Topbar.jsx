import { Link } from "react-router-dom";
import Pokeball from "./Pokeball";

function Topbar(){
    return (
        <nav className="grid grid-cols-4 items-center px-20 py-10  text-white">
            <div className="col-span-2">
                <Pokeball />
                <h1>Pokemon TCG</h1>
            </div>
            <div className="flex col-span-2 justify-between px-15">
                <Link to = '/' >Home</Link>
                <Link to = '/buildDeck'>Build Deck</Link>
                <Link to = '/playGame'>Play Game</Link>
                <Link to = '/profile'>Profile</Link>
            </div>
        </nav>
    )
}

export default Topbar;