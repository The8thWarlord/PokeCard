import { Outlet } from "react-router-dom";
import Topbar from "./Topbar";
import Bottombar from "./Bottombar";

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Topbar />

      <main className="flex-1">
        <Outlet />
      </main>
      
        <Bottombar />
    </div>
  );
}

export default Layout;
