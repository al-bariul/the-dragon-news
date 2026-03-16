import React from "react";
import { Outlet, useNavigation } from "react-router";
import Header from "../components/Header";
import LatestNews from "../components/LatestNews";
import Navbar from "../components/Navbar";
import LeftAside from "../components/HomeLayout/LeftAside";
import RightAside from "../components/HomeLayout/RightAside";
import Loading from "../pages/Loading";

const HomeLayout = () => {
  const { state } = useNavigation();

  return (
    <div>
      <header>
        {/* Header */}
        <Header></Header>

        {/* Marquee or Latest News */}
        <section className="w-11/12 mx-auto my-3">
          <LatestNews></LatestNews>
        </section>

        {/* Navigation Bar */}
        <nav className="w-11/12 mx-auto my-3">
          <Navbar></Navbar>
        </nav>
      </header>

      {/*
       *: used to give every child selector a style
       */}
      <main className="w-11/12 mx-auto my-3 grid grid-cols-12 gap-5">
        {/* Lest Side Bar */}
        <aside className="col-span-3 sticky h-fit top-0">
          <LeftAside></LeftAside>
        </aside>

        {/* Main Content or Children */}
        <section className="main col-span-6">
          {state == "loading" ? <Loading></Loading> : <Outlet></Outlet>}
        </section>

        {/* Right Side Bar */}
        <aside className="col-span-3 sticky h-fit top-0">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default HomeLayout;
