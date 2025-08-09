import React from "react";
import { NavLink, Outlet } from "react-router";
import "../App.css";

const Layout: React.FC = () => {
  return (
    <div className="w-full min-h-screen layout">
      <header className="w-full h-20 flex justify-center items-center">
        <nav className="nav w-fit flex gap-5 items-center p-2">
          <NavLink to="/" className={({ isActive }) => `link ${isActive && "active"}`}>
            Trang chủ
          </NavLink>
          <NavLink to="/order" className={({ isActive }) => `link ${isActive && "active"}`}>
            Đơn hàng
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
