import React, { useState } from 'react'
import './Main.css'
import { Link } from 'react-router-dom'


const Main = () => {
    const [rules, setRules] = useState(false)
    const [select, setSelect] = useState(false)

    const [para, setPara] = useState('')

    const [num, setNum] = useState(1)

    const [numbers, setNumbers] = useState(null)

    const [score, setScore] = useState(0)
   
  
    const handleClick = ()=>{
        if(numbers && select){

          const random = Math.floor(Math.random()* 6) + 1
          setSelect(false)
          setNum(random)
          if(random===numbers){
            setScore(score +random )
            
            
          } else{
            setScore(score - 2 )
          }
        }else{
        setPara('please select a number')
        }
      
        
    }

    const handleNumbers =(item)=>{
      setSelect(true)
      setNumbers(item)
      setPara("")
    }
    
    const handleReset = ()=>{
      setPara('')
      setRules(false)
      setSelect(false)
      setScore(0)
      setNum(1)
      setNumbers(item)
    }
  return (
    <div className='mb-5'>
      <Link to='/'>
      <i className="fa-solid fa-arrow-left"></i>
      </Link>
      <nav className="num-container">
        <div className="score">
            <h1>{score}</h1>
            <p>Total Score</p>
        </div>
        <div className="selector">
            <p style={{fontWeight: 500, color: 'red'}}>{para}</p>
            <div className="numbers">
            <button onClick={ () => handleNumbers(1)}>1</button>
            <button onClick={ () => handleNumbers(2)}>2</button>
            <button onClick={ () => handleNumbers(3)}>3</button>
            <button onClick={ () => handleNumbers(4)}>4</button>
            <button onClick={ () => handleNumbers(5)}>5</button>
            <button onClick={ () => handleNumbers(6)}>6</button>
            </div>
        
        <p>Select Number</p>
        </div>
      </nav>
      <div className="dices">
        <img className='opacity' src={`/dice_${num}.png`}
        onClick={handleClick} alt="" />
        <p>Click on Dice to roll</p>
        <button onClick={handleReset} className="btn first-btn">Reset Score</button>
        <button onClick={()=>setRules(!rules) }   className="btn second-btn">Show Rules</button>
      {rules &&( <div className="rules">
         <h1>How to play dice game</h1>
         <p>Select any number</p>
         <p>Click on dice image</p>
         <p>after click on  dice  if selected number is equal to dice number you will get same point as dice if you get wrong guess then 2 point will be dedcuted </p>
      </div>)}
      </div>
    </div>
  )
}

export default Main
