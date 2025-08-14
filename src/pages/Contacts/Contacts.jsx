import React from 'react'
import img1 from '../Questions/img/noData.png'
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { API } from '../../Components/api/api';
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/bootstrap.css";
import './Contacts.css'
const Contacts = () => {
    const [phone, setPhone] = useState("");
    const [contact, setContact] = useState([]);
    const [contactmodal, setContmodal] = useState(false);
    const [patchmodal, setPatchmodal] = useState(false);
    const [loading, setLoading]= useState(false);
    const [idcontact, setId]= useState();
    const {register, handleSubmit,setValue,reset}= useForm()  
    const getContact = async () => {
     setLoading(true);
        try {
          const res = await API.get("/api/contact");
         
          
          setContact(res.data.data);
        } catch (error) {
          console.log(error);
        } finally {
         setLoading(false);
            
        }
      };
   
      const postContact = async (data) => {
       setLoading(true);
       try {
         const res = await API.post("/api/contact",{
          phone_number:phone ,
          email:data.email ,
            address_en:data.address_en ,
            address_ru:data.address_ru ,
            address_de:data.address_de
         });
        setContmodal(false);
        getContact();
        reset(); 
        setPhone("");
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);
           
       }
     };
     const deleteContact = async (id) => {
       setLoading(true);
       try {
         const res = await API.delete(`/api/contact/${id}`);
        setContmodal(false);
        getContact();
         
         
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);
           
       }
     };
   
     const patchContact = async (data) => {
       setLoading(true);
       try {
         const res = await API.patch(`/api/contact/${idcontact.id}`,{
          phone_number:phone ,
          email:data.email ,
            address_en:data.address_en ,
            address_ru:data.address_ru ,
            address_de:data.address_de
         });
        setPatchmodal(false);
        getContact();
        reset(); 
         
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);
         
           
       }
     };
   
      useEffect(() => {
        getContact();
      }, []);
   
      useEffect(() => {
       if (idcontact) {
    
         //setValue("phone_number", idcontact.phone || "");
         setValue("email", idcontact.email || "");
         setValue("address_en", idcontact.address_en || "");
         setValue("address_ru", idcontact.address_ru || "");
         setValue("address_de", idcontact.address_de || "")

       }
     }, [idcontact, setValue]);
      return (
        <>
   {contactmodal? 
   <div className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
   <div className='h-10/12 p-8 m-auto overflow-scroll rounded-lg shadow-md w-10/12 justify-center bg-white'> 
   <form className='flex flex-col h-[560px] justify-between gap-2'>
   <div className='flex items-center justify-between'><h3>Add Contact</h3>
   <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>(setContmodal(false))}>X</button></div>
   <label >Phone Number</label>
   <PhoneInput
      country={"uz"}
      enableSearch={true}
      value={phone}
      onChange={(phone) => setPhone(phone)}
    />
   <label>Email:</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="email" {...register("email",{required:"Category-de"})}/>
   <label>Address (EN)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3} {...register("address_en",{required:"Category-en"})}></textarea>
   <label >Address (RU)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("address_ru",{required:"Category-en"})}></textarea>
   <label>Address (DE)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("address_de",{required:"Category-en"})}></textarea>
   <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
   onClick={handleSubmit(postContact)}>Add Contact</div>
   {loading?(<div className='loader'></div>):""}
   </form>
   </div>
   </div>:""}
   {patchmodal?( 
   <form className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
   <div className='h-10/12 p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
   <div className='flex flex-col h-full justify-between gap-2'>
   <div className='flex items-center justify-between'><h3>Edit Contact</h3>
   <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>(setPatchmodal(false))}>X</button></div>
   <label >Phone Number</label>
   <PhoneInput
      country={"uz"}
      enableSearch={true}
      value={idcontact.phone}
      onChange={(phone) => setPhone(phone)}
    />
   <label>Email:</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="email" {...register("email",{required:"Category-de"})}/>
   <label>Address (EN)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3} {...register("address_en",{required:"Category-en"})}></textarea>
   <label >Address (RU)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("address_ru",{required:"Category-en"})}></textarea>
   <label>Address (DE)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("address_de",{required:"Category-en"})}></textarea>
   <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
   onClick={handleSubmit(patchContact)}>Edit Contact</div>
   {loading?(<div className='loader'></div>):""}
   </div>
   </div>
   
   </form>):("")}
          <div className="">
           {loading?(<div className='loader'></div>):""}
           <div className='flex items-center justify-between'>
               <h2>Contact</h2>
               <button className='btn-add' onClick={(e)=>{setContmodal(true),reset()}}>Add Contact</button>
           </div>
           {contact.length>0?( <div className="h-[92vh] max-w-screen overflow-scroll bg-gray-100 p-6">
              <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg">
                <thead className="bg-gray-200 text-gray-700">
                  <tr>
                    
                    <th className="py-2 px-4 border">№</th>
                    <th className="py-2 px-4 border">Phone number</th>
                    <th className="py-2 px-4 border">Email:</th>
                    <th className="py-2 px-4 border">Address EN</th>
                    <th className="py-2 px-4 border">Action</th>
                  </tr>
                </thead>
                
                <tbody className="text-gray-800">    
                    {contact.map((todo,index)=>(
                        
                  <tr className="hover:bg-gray-50" key={todo?.id || index}>
                    <td className="py-2 px-4 border-b text-center">{index+1}</td>
                    <td className="py-2 px-4 border-b text-center">{todo?.phone_number}</td>
                    <td className="py-2 px-4 border-b text-center">{todo?.email}</td>
                    <td className="py-2 px-4 border-b text-center">{todo?.address_en}</td>
                    <td className="py-2 px-4 border-b justify-center flex items-center gap-1.5"><button className='bg-red-500 text-white cursor-pointer rounded-full px-4 py-2' onClick={(e)=>deleteContact(todo.id)}>delete</button>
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
export default Contacts