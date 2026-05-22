import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Usercard from './components/Usercard'
import Dashboard from './components/UserDashboard'
import LoginEvent from './components/LoginEvent'
import Todolist from './components/Todolist'
import Togglenote from './components/Togglenote'
 import Names from "./components/Names"
import LoginPage from './components/Login'
import ClientPortalPrototype from './components/ClientPortalPrototype'

function App() {
  const [count, setCount] = useState(0)

   const list=[1,2,3,4,5]
  
   
  return (
    <>
       {/* <div className='di'>
        {count}
       </div>
     
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count  
        </button>
        <button onClick={() => setCount((count) => 0)}>
          reset  
        </button>
        <button onClick={() => setCount((count) => count - 1)}>
          decrmeant  
        </button>
    

      </div> */}
      {/* <Dashboard/> */}
       {/* <LoginEvent/>  */}
     {/* <Todolist/>
      <Togglenote/>  */}
     {/* <Name name={"abdirashiid"} istrue={false}/>
     <Name name={"abdilahi"} istrue={true}/>
     <Name name={"cali"} istrue={true}/>
    
    {list.map((t)=>
      <ul key={t}>
        <li>{t}</li>
      </ul>
    )} */}


 {/* <Names name={"abdirashid"} />
  <Names  />*/}
 <ClientPortalPrototype/>
    
    </>
  )
}

export default App
