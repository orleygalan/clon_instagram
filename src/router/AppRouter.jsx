import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Busqueda from "../pages/Busqueda";
import Menu from "../components/Menu";
import Mas from "../pages/Mas";
import Like from "../pages/Like";
import Provider from "../components/Provider";
import Profile from "../pages/Profile";
import Admin from "../pages/Admin";
import Login from "../pages/Login";
import Register from "../pages/register";

export default function AppRouter() {
  return (
    <>
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/busqueda" element={<Busqueda />} />
          <Route path="/mas" element={<Mas />} />
          {/* <Route path="/like" element={<Like />} /> */}
          <Route path="/profile" element={<Profile />} />
          <Route
            path="/admin"
            element={
              <Provider>
                <Admin />
              </Provider>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
