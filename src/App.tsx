import { Route, Routes } from "react-router-dom";
import "./App.css";
import NavBar from "./components/NavBar";
import AddTask from "./components/AddTask";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<h1>My List</h1>} />
        <Route path="/add" element={<AddTask />} />
      </Routes>
    </>
  );
}

export default App;
