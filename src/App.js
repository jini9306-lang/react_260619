import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css';
import HomeView from "./views/HomeView";
import Subpage1 from "./views/Subpage1";
import Subpage2 from "./views/Subpage2";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/sub1" element={<Subpage1 />} />
        <Route path="/sub2" element={<Subpage2 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
