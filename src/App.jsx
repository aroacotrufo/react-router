import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from 'react'
import { BudgetProvider } from './context/BudgetContext'
import HomePages from "./pages/HomePages"
import Products from "./pages/Products"
import ChiSiamo from "./pages/ChiSiamo"


function App() {


  return (
    <>

      <BudgetProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePages />} />
            <Route path="/products" element={<Products />} />
            <Route path="/chisiamo" element={<