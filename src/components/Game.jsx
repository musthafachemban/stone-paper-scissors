import React, { useEffect, useState } from 'react'
import './Game.css'
import paper from '../assets/images/paper-emoji.png'
import rock from '../assets/images/rock-emoji.png'
import scissor from '../assets/images/scissors-emoji.png'
import Swal from 'sweetalert2'


function Game() {

   const [playerchoice,setPlayerchoice]=useState("")
   const [computerchoice,setComputerchoice]=useState("")
   const [playerresult,setPlayerresult]=useState(0)
   const [Computerresult,setComputerresult]=useState(0)
   const [counter,setCounter]=useState(0)
   const [status,setStatus]=useState(true)


   const choiceComputer=["rock","paper","scissor"]

     const logic=(playerchoice,computerchoice)=>{
         if(playerchoice===computerchoice){
          return 0;
         }else if (
          playerchoice ==='rock'&&computerchoice==="scissor" ||
          playerchoice ==='scissor'&&computerchoice==="paper" ||
          playerchoice ==='paper'&&computerchoice==="rock"
         ){
          return 1
         }else {
          return -1
         }
     }

     const refresh=()=>{
      window.location.reload()
     }

  function clicked(choice){
    const newCounter = counter + 1;
    setCounter(newCounter);



    if (newCounter === 10) {
      let finalResult = '';
      
  
      if (playerresult === Computerresult ) {
        finalResult = 'Match tie';
      } else if (playerresult > Computerresult) {
        finalResult = 'You win';
      }else {
        finalResult='Computer Win'
      }
 

      Swal.fire({
        title: `<h1 style="color:#4CAF50;">🌟 ${finalResult} </h1>
           <h3 style="color:white;">Your Result : ${playerresult}</h3>
           <h3 style="color:white;">Computer Result : ${Computerresult}</h3>
        `,
        imageUrl: 'https://i.gifer.com/93Fi.gif',
        imageWidth: 550,
        imageHeight: 300,
        imageAlt: 'Cute animation',
        focusConfirm: false,
        confirmButtonText: "Congratatulation"

       
      }).then((result)=>{
        if(result.isConfirmed){
          refresh()
        }
      })

      setPlayerchoice("")
      setComputerchoice("")
      setPlayerresult(0)
      setComputerresult(0)
      
      
    }else{
      
      const random=Math.floor(Math.random()*3)
      const cc =choiceComputer[random]

      setPlayerchoice(choice)
     
      setComputerchoice(cc)
      const result= logic(choice,cc)
    
  
       if(result===1){
        setPlayerresult(prev=>prev+1)
       }else if(result===-1){
        setComputerresult(prev=>prev+1)
       }
    
    setCounter(counter+1)
    }
    
  }
 

  useEffect(()=>{
     if(counter==10){
      setStatus(false)
     }
     
  },[counter])
 
  return (
      <div className="container">
        <div className="row">
            <div className="col-12">
                <h1 className='text-center mt-5 text-light'>Welcome To <span className='text-warning'>Rock Paper Scissor</span> Game </h1>
            </div>
            <div className="row text-center">
              <div className="col-12 mt-5 ">
                 <button onClick={()=> status && clicked('paper')}  style={{   border: "1px solid white", borderRadius:"50%"}}   className='img me-5' disabled={!status} >
                 <img className='p-3' style={{width:'150px' , borderRadius:"50%"}} src={paper} alt="" /></button>

                 <button onClick={()=>status && clicked('rock')}   style={{ border: "1px solid white", borderRadius:"50%"}} className='me-5' disabled={!status}>
                  <img className='p-3' style={{width:'150px' , borderRadius:"50%"}} src={rock} alt="" /></button>
                 <button onClick={()=>status && clicked('scissor')}  style={{ border: "1px solid white", borderRadius:"50%"}} className='me-5' disabled={!status}>
                  <img className='p-3' style={{width:'150px' , borderRadius:"50%"}} src={scissor} alt="" /></button>
              </div>
          
            </div>


            <div className="row mt-5">
              <div className="col-12 text-center  text-light">
                <h3>Your Choice : <span className='text-warning'>{playerchoice}</span></h3>
              </div>
            </div>

            <div className="row">
              <div className="col-12 text-center text-light">
                <h3>Computer Choice : <span className='text-warning'>{computerchoice}</span></h3>
              </div>
            </div>

            <div className="row mt-5">
              <div className="col-12 text-center text-light">
                <h1>Your Score : <span className='text-warning'>{playerresult}</span></h1>
              </div>
            </div>

            <div className="row">
              <div className="col-12 text-center text-light">
                <h1>Computer Score : <span className='text-warning'>{Computerresult}</span></h1>
              </div>
            </div>
            

        </div>
       
       <div className="row">
        <div className="col text-center">
          <button onClick={()=>refresh()} className='btn btn-warning w-25 mt-5 '>RESTART</button>
        </div>
       </div>
        

      </div>
  )
}

export default Game