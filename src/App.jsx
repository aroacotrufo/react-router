import { BrowserRouter, Routes, Route } from "react-router-dom";
import {useState} from 'react'

import HomePages from "./pages/HomePages"
import Products from "./pages/Products"
import ChiSiamo from "./pages/ChiSiamo"


function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePages />} />
          <Route path="/products" element={<Products />} />
          <Route path="/chisiamo" element={<ChiSiamo />} />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
