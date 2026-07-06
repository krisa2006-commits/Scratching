import React from "react";

import NewArrivals from "./NewArrivals";
import Rings from "./Rings";
import Necklaces from "./Necklaces";
import Earrings from "./Earrings";
import { Link } from "react-router-dom";

const Home = () => {
  const navLink = [
    { id: 1, page: "NewArrivals", path: "/newArrivals" },
    { id: 2, page: "Rings", path: "/rings" },
    { id: 3, page: "Necklaces", path: "/necklaces" },
    { id: 4, page: "Earrings", path: "/earrings" },
  ];

  return (
    <div className="home-box">
      {navLink.map((link) => (
        <Link to={link.path} key={link.page}>
          <button>Click to {link.page}</button>
        </Link>
      ))}
    </div>
  );
};

export default Home;