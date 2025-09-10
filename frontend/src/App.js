import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import ListaVehiculos from "./ListaVehiculos";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vehiculos" element={<ListaVehiculos />} />
      </Routes>
    </Router>
  );
}

export default App;
