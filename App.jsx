import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import Home from "./Pages/Home";
import NewArrivals from "./Pages/NewArrivals";
import Rings from "./Pages/Rings";
import Necklaces from "./Pages/Necklaces";
import Earrings from "./Pages/Earrings";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/newArrivals" element={<NewArrivals />} />
          <Route path="/rings" element={<Rings />} />
          <Route path="/necklaces" element={<Necklaces />} />
          <Route path="/earrings" element={<Earrings />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
