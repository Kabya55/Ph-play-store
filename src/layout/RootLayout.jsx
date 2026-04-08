import React from "react";
import { Outlet } from "react-router";
import Nav from "../component/nav/Nav";
import Footer from "../component/footer/Footer";

const RootLayout = () => {
  return (
    <div>
      <Nav></Nav>
      <Outlet />
      <Footer></Footer>
    </div>
  );
};

export default RootLayout;
