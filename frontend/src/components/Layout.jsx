import React from "react";
import Sidebar from "./Sidebar.jsx";
import Navbar from "./Navbar.jsx";

const Layout = ({ children, showSidebar = false }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        {showSidebar && <Sidebar />}
        <div className="flex-1 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
};

export default Layout;