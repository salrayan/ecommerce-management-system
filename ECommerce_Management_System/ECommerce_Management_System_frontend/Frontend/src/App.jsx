import React from "react";
import Layout from "./Layout/Layout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AddProduct from "./pages/AddProduct";
import Products from "./pages/Products";
import Protected from "./routes/Protected";
import UpdateProduct from "./pages/UpdateProduct";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route
              index
              element={
                <Protected>
                  <Products />
                </Protected>
              }
            ></Route>
            <Route
              path="add-product"
              element={
                <Protected>
                  <AddProduct />
                </Protected>
              }
            ></Route>
            <Route path="login" element={<Login />}></Route>
            <Route path="signup" element={<Signup />}></Route>
            <Route path="update/:id" element={<UpdateProduct />}></Route>
            <Route path="details/:id" element={ <ProductDetails/>}></Route>
            <Route path="/cart" element={<Protected><Cart/></Protected>}></Route>
           
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
