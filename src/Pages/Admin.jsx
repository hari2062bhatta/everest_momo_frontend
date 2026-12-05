import { Outlet } from "react-router";
import AdminleftSection from "../components/Admin/AdminleftSection";

function Admin() {
  return (
    <div className="flex flex-col md:flex-row gap-2 w-full h-full">
      <div className="w-full md:w-64 md:shrink-0">
        <AdminleftSection />
      </div>
      <div className="w-full md:flex-1 min-w-0">
        <Outlet />
      </div>
    </div>
  );
}

export default Admin;