import React from "react";
import { Navigate } from "react-router";

const Home = () => {
  // return <div>Home Page</div>;
  return <Navigate to={"/category/1"}></Navigate>;
};

export default Home;
