import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { API } from '../../Components/api/api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const {register, handleSubmit}= useForm();
    const [alert, setAlert] = useState(false);
    const [alerttwo, setAlerttwo] = useState(false);
    const [log, setLog]= useState([]);
const navigate = useNavigate();
    const getLogin = async (data) =>{
        
        try{
 const response = await API.post("/api/auth/login",{
    login: data?.login,
  password: data?.password,
  
 });
 localStorage.setItem("token", response?.data.data.access_token);
 setLog(response);
 setAlerttwo(true);
 navigate("/");

}catch(error){
    console.log(error);
    setAlert(true);
    setLog(error)
}finally{
    console.log("ok");
    
}
    }
  return (
    <> {alert?( <div className="mt-2 absolute w-full bg-red-500 text-sm text-white rounded-lg p-4" role="alert" tabindex="-1" aria-labelledby="hs-solid-color-danger-label">
    <span id="hs-solid-color-danger-label" className="font-bold">Danger:</span> {log.response.data.message.message}
  </div>):""}
  {alerttwo?( <div class="mt-2 absolute w-full bg-teal-500 text-sm text-white rounded-lg p-4" role="alert" tabindex="-1" aria-labelledby="hs-solid-color-success-label">
  <span id="hs-solid-color-success-label" class="font-bold">Success</span>
</div>):""}
    <div className='w-full h-screen flex justify-center bg-gray-100'>
   
        <div className='h-{390px} p-8 m-auto rounded-lg shadow-md w-96 justify-center bg-white md:w-96'>
<form className='flex flex-col h-full justify-between gap-2'>    
<h2 className='text-center'>Login</h2>
<div className='flex flex-col'>
<label >Login</label>
<input type="text" className='border-gray-300 outline-blue-300 border p-2 rounded-lg'
  {...register("login", { required: "Username kirit" })}
/>
</div>
<div className='flex flex-col'>
<label>Password</label>
<input className='border border-gray-300 outline-blue-300 p-2 rounded-lg' type="password" 
{...register("password", {required: "Password kirit" })}
/>
</div>
<div className='login-btn bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
onClick={handleSubmit(getLogin)}
>Login</div>
</form>
        </div>
    </div>
    </>
  )
}

export default Login