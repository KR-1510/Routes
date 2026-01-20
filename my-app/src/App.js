import { Outlet } from "react-router";import React from 'react'
import Header from "./components/Header";
import Footer from "./components/Footer";
import './index.css';
const App = () => {
  return (
    <div class="app">
      <Header/>
    <main><Outlet/></main>
    <Footer/>
    </div>
  )
}

export default App
