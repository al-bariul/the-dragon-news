import React from "react";
import logo from "../assets/logo.png";
import { format } from "date-fns";

const Header = () => {
  return (
    <div className="flex justify-center flex-col items-center gap-3">
      <img className="w-[400px] mt-5" src={logo} alt="" />
      <p className="text-accent">Journalism Without Fear or Favour</p>
      <p className="font-semibold text-accent">
        <span className="text-black">{format(new Date(), "EEEE,")}</span>
        <span>{format(new Date(), " MMMM d, yyyy")}</span>
      </p>
    </div>
  );
};

export default Header;
