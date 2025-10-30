import React from "react";

export const Header = ({ title }) => {
  return (
    <div className=" bg-linear-to-br hover:from-purple-900  transition-all duration-[3s] from-purple-400 to-65% to-purple-600 text-7xl text-center pb-10 pt-10 text-white">
      {title}
    </div>
  );
};
