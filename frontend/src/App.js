import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Home from "./Home";
import ListaVehiculos from "./ListaVehiculos";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div key={location.pathname} transition-style="in:circle:right">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/vehiculos" element={<ListaVehiculos />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}

export default App;
