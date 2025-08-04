import React from 'react'
import Hero from '../components/Hero'
import CarCards from '../components/CarCards'
import Featured from '../components/Featured'
import Banner from '../components/Banner'
import Testimonial from '../components/Testimonial'
import Newsletter from '../components/Newsletter'

const Home = ({ setShowLogin }) => {
  return (
    <div>
        <Hero/>
        <Featured/>
        <Banner setShowLogin={setShowLogin}/>
        <Testimonial/>
        <Newsletter/>
    </div>
  )
}

export default Home