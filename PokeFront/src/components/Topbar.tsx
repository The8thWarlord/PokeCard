import { Link } from "react-router-dom";

function Topbar() {
  return (
    <div className="justify-around bg-blue-900 grid grid-cols-2 items-center">
      
      <div className="ml-50"><Link to="/">Pokemon TCG</Link></div>


      <div className="grid grid-cols-4 justify-around">
        <div>
          <Link to="/">Home </Link>
        </div>
        <div>
          <Link to="/Builddeck">Build Deck </Link>
        </div>
        <div>
          <Link to="/Playgame">Play Game </Link>
        </div>
        <div>
          <Link to="/Profile">Profile</Link>
        </div>
      </div>
    </div>
  );
}

export default Topbar;
