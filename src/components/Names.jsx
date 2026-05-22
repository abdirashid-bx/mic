import React, { useEffect, useState } from 'react'
 
 export default function Names({error}) {
    
    // if(istrue==true){
    //     return <p>welcome admin</p>
    // }
    // else{
    //     return <p>please loging</p>
    // }

    const istrue= true;
    const [count,setcount]=useState(0)
   function handleadd(){
       setcount((prev) => prev+1)
        
    }
   function handledelete(){
       setcount((prev) => prev-1)
    }
   function reset(){
       setcount((prev) => prev=0)
    }
    useEffect(()=>{
       function handledocument(){
         document.title=count;
       }
       handledocument()
    },[count])
    const [userss,setuser]=useState([])
    useEffect(()=>{
      
       const users=async()=>{
         try {
          const response=await fetch("https://jsonplaceholder.typicode.com/users")
       const data=await response.json();
       console.log(data)
       setuser(data);
       console.log("the data",userss);

      } catch (error) {
        console.log(error)
      }
    
       }
          users()
    },[])
   const [state,uste]=useState([1,23,5,6,4])
   const [show,hide]=useState(false)
   return (
   <>
 
      <button onClick={()=> hide(true)}>
         show
      </button>
      <button onClick={()=> hide(false)}>
         hide
      </button>
      {show ?    <div> <p>{count}</p>
    <button onClick={()=> handleadd()}>add</button>
    <button onClick={()=> reset()}>reset</button>
    <button onClick={()=> handledelete()} >delete</button>
    
     {state.map((t)=>(
      <ul key={t}>
         <li>{t}</li>
      </ul>
     ))} </div>: <p>{error}</p>}
     
     
   </>
  
    
  
   )
 }
 