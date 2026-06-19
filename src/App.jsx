import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ERPSoftware from './components/ERPSoftware'
import Features from './components/Features'
import Ecosystem from './components/EcoSystem'
import Footer from "./components/footer";
import FAQ from './components/FAQ'
import ChooseUs from './components/ChooseUs'
import './App.css'

function App() {

  return (
    <>
      <Header />
      <Hero />
      <ERPSoftware />
      <Features />
      <Ecosystem />
      <FAQ />
      <ChooseUs />
      <Footer />
    </>
  )
}

export default App
