import React, { useState } from 'react'
import styles from "./styles.module.css"
 
export default function Togglenote() {
    const [value,setvalue]=useState(false)

  return (
    <div className='cont1'>
        <div className='con2'> 
        <button onClick={()=> setvalue(true)}   className={styles.button} >Click too see the note</button>
        <button onClick={()=> setvalue(false)} >Hide the note</button>
        {
            value && <p className='hide'>Please Submit your assigment on time </p>
        }

        </div>
        {/* <img src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=500" alt="" /> */}
        {/* <img src={google} alt=""/> */}
        <img src="/Google__G__logo.svg.webp" alt=""/>
    </div>
  )
}
