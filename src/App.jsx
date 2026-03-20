import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePages from "./pages/HomePages"
import Products from "./pages/Products"
import ChiSiamo from "./pages/ChiSiamo"
import AppHeader from "./components/AppHeader"

function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<AppHeader />} >
            <Route path="/" element={<HomePages />} />
            <Route path="/products" element={<Products />} />
            <Route path="/chisiamo" element={<ChiSiamo />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
