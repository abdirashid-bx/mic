import React, { useState } from "react";

export default function LoginPage() {
    const [username,setusername]=useState("");
    const [password,setpass]=useState("");

    const pass="pass123"
    const usern="username"
    const hadleus=(event)=>{
        setusername(event)
    }
      const handlepass=(event)=>{
    setpass(event)
    }
    const handlelogin=()=>{
     if(username===usern && password==pass){
        alert("success")
     }else{
        alert("fail")
     }
    }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f2f2f2",
      }}
    >
      <form
        style={{
          padding: "20px",
          backgroundColor: "white",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          width: "300px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Login
        </h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={()=> hadleus(event.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="password"
          placeholder="Password"
            value={password}
          onChange={()=> handlepass(event.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <button
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={()=> handlelogin()}
        >
          Login
        </button>
      </form>
    </div>
  );
}
