import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './pages/Login/Login'
import Layout from './Components/Layout/Layout'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
function App() {
  const navigate=useNavigate()
  const token = localStorage.getItem("token");
useEffect(()=>{
  if(!token){
    navigate("/login")
  }
},[token])
  return token ? <Layout /> : <Login />;
}

export default App
