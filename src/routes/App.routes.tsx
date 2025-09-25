import { Routes, Route } from "react-router";
import { Home } from "../pages/Home";
import { Products } from "../pages/Products";
import { NotFound } from "../pages/NotFound";
import { Details } from "../pages/Details";
import { Layout } from "../components/Layout";
import { Login } from "../pages/Login";

export function AppRoutes(){
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route path="/" index element={<Home />}/>
                <Route path="/products" element={<Products />}/>
                <Route path="/products/:id" element={<Details />}/>
            </Route>

            <Route path="/profile" element={<Login />}/>

            <Route path="*" element={<NotFound />}/>
        </Routes>
    )
}