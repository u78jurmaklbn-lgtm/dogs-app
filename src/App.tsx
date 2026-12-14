import { Routes, Route, Link } from "react-router-dom";
import Home from "./assets/Home";
import Dogs from "./assets/Dogs_tsx";

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        {" | "}
        <Link to="/dogs">Dog Breeds</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dogs" element={<Dogs />} />
      </Routes>
    </div>
  );
}

export default App;