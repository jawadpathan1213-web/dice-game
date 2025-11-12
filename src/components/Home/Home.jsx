import React from 'react'

import './Home.css'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='container flex justify-center'>
        <img src="/dices.png" alt="img loading" />
        <div className="second-section flex items-center">
            <div className="section flex flex-col gap-5">
                <h1 className='font-bold text-7xl'>DICE GAME</h1>
                <Link to = '/main'>
                <button  className=' play-btn bg-black text-white w-50 self-end p-1 cursor-pointer rounded-sm' >PLAY NOW</button>
                </Link>
            </div>
        </div>
    </div>
  )
}

export default Home
