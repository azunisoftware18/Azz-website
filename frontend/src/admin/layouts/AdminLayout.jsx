import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import { Helmet } from "react-helmet-async";

export default function AdminLayout() {
  return (
    <>
    <Helmet>
        <meta
          name="robots"
          content="noindex, nofollow"
        />
      </Helmet>
    <div className="flex h-screen bg-slate-100">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
    </>
  );
}
