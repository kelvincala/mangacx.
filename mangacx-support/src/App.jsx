import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Problem from './sections/Problem'
import Solution from './sections/Solution'
import EasyQuickSafe from './sections/EasyQuickSafe'
import Objections from './sections/Objections'
import Offer from './sections/Offer'
import Proof from './sections/Proof'
import Guarantee from './sections/Guarantee'
import Urgency from './sections/Urgency'
import FinalCTA from './sections/FinalCTA'

export default function App() {
  return (
    <div className="min-h-screen bg-premium-bg">
      <Header />
      
      <main>
        <Hero />
        <Problem />
        <Solution />
        <EasyQuickSafe />
        <Objections />
        <Offer />
        <Proof />
        <Guarantee />
        <Urgency />
        <FinalCTA />
      </main>
      
      <Footer />
    </div>
  )
}