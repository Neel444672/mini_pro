
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";


import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Home from "./pages/Home";
import About from "./pages/About";
import AddStudent from "./pages/AddStudent";
import ViewStudent from "./pages/ViewStudent";
import UpdateStudent from "./pages/UpdateStudent";
import AllStudent from "./pages/AllStudent";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/about" element={<About />} />

        <Route path="/add" element={<AddStudent />} />
        <Route path="/view" element={<ViewStudent />} />
        <Route path="/update/:id" element={<UpdateStudent />} />
        <Route path="/all" element={<AllStudent />} />

      </Routes>
     
    </BrowserRouter>
  );
}

export default App;
