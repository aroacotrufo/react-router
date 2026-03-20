import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home"
import Products from "./pages/Products"
import Contacts from "./pages/Contacts"


function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />} >
          <Route path="/" element={<HomePages />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contacts" element={<ChiSiamo />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
