import React from 'react'
import img1 from '../Questions/img/noData.png'
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { API } from '../../Components/api/api';
import './Team.css'
import axios from 'axios';
const Team = () => {
    const token= localStorage.getItem("token")
    const [file, setFile] = useState(null);
    const [team, setTeam] = useState([]);
    const [teammodal, setTeammodal] = useState(false);
    const [patchmodal, setPatchmodal] = useState(false);
    const [loading, setLoading]= useState(false);
    const [idteam, setId]= useState();
    const {register, handleSubmit,setValue,reset}= useForm()  
    const getTeam = async () => {
     setLoading(true);
        try {
          const res = await API.get("/api/team-section");
         
          
          setTeam(res.data.data);
        } catch (error) {
          console.log(error);
        } finally {
         setLoading(false);
            
        }
      };
      
      const postTeam = async (data) => {
        setLoading(true);
      const filere = new FileReader()
        const dataForm = new FormData();
        dataForm.append("image", filere.readAsBinaryString(file));
        dataForm.append("full_name", data.full_name);
        dataForm.append("position_de", data.position_de);
        dataForm.append("position_ru", data.position_ru);
        dataForm.append("position_en", data.position_en);
      
        try {
          const res = await axios.post("https://testaoron.limsa.uz/api/team-section", dataForm, {
           headers: {
             Authorization: `Bearer ${token}`, // Исправлено: строка шаблона
              "Content-Type": "application/json", // Ключ в кавычках
           },
         });
          setTeammodal(false);
          getTeam();
          reset();
        } catch (error) {
          console.log(error);
        } finally {
          setLoading(false);
        }
      };
     const deleteTeam = async (id) => {
       setLoading(true);
       try {
         const res = await API.delete(`/api/team-section/${id}`);
        setTeammodal(false);
        getTeam();
         
         
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);
           
       }
     };
   
     const patchTeam = async (data) => {
       setLoading(true);
       try {
         const res = await API.patch(`/api/team-section/${idteam.id}`,{
          phone_number:phone ,
          email:data.email ,
            address_en:data.address_en ,
            address_ru:data.address_ru ,
            address_de:data.address_de
         });
        setTeammodal(false);
        getTeam();
        reset(); 
         
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);
         
           
       }
     };
   
      useEffect(() => {
        getTeam();
      }, []);
   
      useEffect(() => {
       if (idteam) {
    
         //setValue("phone_number", idcontact.phone || "");
         setValue("email", idcontact.email || "");
         setValue("address_en", idcontact.address_en || "");
         setValue("address_ru", idcontact.address_ru || "");
         setValue("address_de", idcontact.address_de || "")

       }
     }, [idteam, setValue]);
      return (
        <>
   {teammodal? 
   <div className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
   <div className='h-10/12 p-8 m-auto overflow-scroll rounded-lg shadow-md w-10/12 justify-center bg-white'> 
   <form className='flex flex-col h-[560px] justify-between gap-2'>
   <div className='flex items-center justify-between'><h3>Add Contact</h3>
   <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>(setTeammodal(false))}>X</button></div>
   <label >Full Name</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("full_name",{required:"Category-de"})}/>
   <label>Position (English)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3} {...register("position_en",{required:"Category-en"})}></textarea>
   <label >Position (Russian)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("position_ru",{required:"Category-en"})}></textarea>
   <label>Position (German)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("position_de",{required:"Category-en"})}></textarea>
   <label>Upload Image</label>
   <input type="file" className='border-gray-300 outline-blue-300 border p-2 rounded-lg' onChange={(e)=>(setFile(e.target.files[0]))}/>
   <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
   onClick={handleSubmit(postTeam)}>Add Color</div>
   {loading?(<div className='loader'></div>):""}
   </form>
   </div>
   </div>:""}
   {patchmodal?( 
   <form className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
   <div className='h-10/12 p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
   <div className='flex flex-col h-full justify-between gap-2'>
   <div className='flex items-center justify-between'><h3>Edit Team</h3>
   <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>(setPatchmodal(false))}>X</button></div>
   <label >Phone Number</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="email" {...register("email",{required:"Category-de"})}/>
   <label>Email:</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="email" {...register("email",{required:"Category-de"})}/>
   <label>Address (EN)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3} {...register("address_en",{required:"Category-en"})}></textarea>
   <label >Address (RU)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("address_ru",{required:"Category-en"})}></textarea>
   <label>Address (DE)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("address_de",{required:"Category-en"})}></textarea>
   <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
   onClick={handleSubmit(patchTeam)}>Edit Color</div>
   {loading?(<div className='loader'></div>):""}
   </div>
   </div>
   
   </form>):("")}
          <div className="">
           {loading?(<div className='loader'></div>):""}
           <div className='flex items-center justify-between'>
               <h2>Team</h2>
               <button className='btn-add' onClick={(e)=>{setTeammodal(true),reset()}}>Add Team</button>
           </div>
           {team.length>0?( <div className="h-[92vh] max-w-screen overflow-scroll bg-gray-100 p-6">
              <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg">
                <thead className="bg-gray-200 text-gray-700">
                  <tr>
                    
                    <th className="py-2 px-4 border">№</th>
                    <th className="py-2 px-4 border">Image</th>
                    <th className="py-2 px-4 border">Full Name:</th>
                    <th className="py-2 px-4 border">Position</th>
                    <th className="py-2 px-4 border">Action</th>
                  </tr>
                </thead>
                
                <tbody className="text-gray-800">    
                    {team.map((todo,index)=>(
                        
                  <tr className="hover:bg-gray-50" key={todo?.id || index}>
                    <td className="py-2 px-4 border-b text-center">{index+1}</td>
                    <td className="py-2 px-4 border-b text-center"><div className="img-info"><img src={`https://testaoron.limsa.uz/${todo?.image}`} alt="img" /></div></td>
                    <td className="py-2 px-4 border-b text-center">{todo?.full_name}</td>
                    <td className="py-2 px-4 border-b text-center">{todo?.position_en}</td>
                    <td className="py-2 px-4 border-b flex justify-center items-center gap-1.5"><button className='bg-red-500 text-white cursor-pointer rounded-full px-4 py-2' onClick={(e)=>deleteTeam(todo.id)}>delete</button>
                    <button className='bg-yellow-400 text-white cursor-pointer rounded-full px-4 py-2'onClick={(e)=>{setPatchmodal(true);setId(todo)}}>edit</button></td>
                    </tr>
                ))}
                </tbody>
                  
                
              </table>
            </div>):(
            <div className='question-wrp'>
            <div className='img-question'><img src={img1} alt="noData" /></div>
            <p>No Data Available</p>
                        </div>)} 
           
          </div>
        </>
     
      
      
      );
    };

export default Team