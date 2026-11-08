import { Outlet } from "react-router-dom";
import Topbar from "../components/Topbar";

function Layout() {
  return(
  <div className="h-screen bg-linear-to-br from-[#080d1a] via-[#121026] to-[#05070e] text-white">
    <Topbar />
    <main className="flex-1 overflow-hidden p-6 flex flex-cols">
      <Outlet />
    </main>
  </div>)
}   

export default Layout;