import React from 'react'

export default function Todolist() {
    const todos=["learn react", "practise hooks", "build project"]
      const style={
     backgroundColor: "red",
     color:"white"
    }
    const ulstyle={
      display:"flex",
      justfiyContent:"center",
      fontSize:"20px",
      color:"blue"
    }
  return (
    <div className='contai'>
        <h3  style={style}>My todo</h3>
        {todos.map((todo)=> 
        <ul key={todo} style={ulstyle}>
            <li>{todo}</li>
        </ul>
        )}
    </div>
  )
}
 

  
 