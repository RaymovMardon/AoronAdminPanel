import React from 'react'
import img1 from './img/noData.png'
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { API } from '../../Components/api/api';

import './style.css'
const Questions = () => {
    const [faq, setFaq] = useState([]);
    const [faqmodal, setFaqmodal] = useState(false);
    const [patchmodal, setPatchmodal] = useState(false);
    const [loading, setLoading]= useState(false);
    const [idfaq, setId]= useState();
    const {register, handleSubmit,setValue,reset}= useForm()  
    const getFaq = async () => {
     setLoading(true);
        try {
          const res = await API.get("/api/faq");
         
          
          setFaq(res.data.data);
        } catch (error) {
          console.log(error);
        } finally {
         setLoading(false);
            
        }
      };
   
      const postFaq = async (data) => {
       setLoading(true);
       try {
         const res = await API.post("/api/faq",{
            question_en:data.question_en ,
            question_ru:data.question_ru ,
            question_de:data.question_de ,
            answer_en:data.answer_en ,
            answer_ru:data.answer_ru ,
            answer_de:data.answer_de 
         });
        setFaqmodal(false);
        getFaq();
        reset(); 
         
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);
           
       }
     };
     const deleteFaq = async (id) => {
       setLoading(true);
       try {
         const res = await API.delete(`/api/faq/${id}`);
        setFaqmodal(false);
        getFaq();
         
         
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);
           
       }
     };
   
     const patchFaq = async (data) => {
       setLoading(true);
       try {
         const res = await API.patch(`/api/faq/${idfaq.id}`,{
            question_en:data.question_en ,
            question_ru:data.question_ru ,
            question_de:data.question_de ,
            answer_en:data.answer_en ,
            answer_ru:data.answer_ru ,
            answer_de:data.answer_de 
         });
        setPatchmodal(false);
        getFaq();
        reset(); 
         
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);
         
           
       }
     };
   
      useEffect(() => {
        getFaq();
      }, []);
   
      useEffect(() => {
       if (idfaq) {
         setValue("question_en", idfaq.question_en || "");
         setValue("question_ru", idfaq.question_ru || "");
         setValue("question_de", idfaq.question_de || "");
         setValue("answer_en", idfaq.answer_en || "");
         setValue("answer_ru", idfaq.answer_ru || "");
         setValue("answer_de", idfaq.answer_de || "");

       }
     }, [idfaq, setValue]);
      return (
        <>
   {faqmodal? 
   <div className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
   <div className='h-10/12 p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
   <form className='flex flex-col h-full justify-between gap-2'>
   <div className='flex items-center justify-between'><h3>Add FAQ</h3>
   <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>(setFaqmodal(false))}>X</button></div>
   <label >Question (EN)</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("question_en",{required:"Category-en"})}/>
   <label>Answer (EN)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg' rows="3" {...register("answer_en",{required:"Category-en"})}></textarea>
   <label >Question (RU)</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("question_ru",{required:"Category-de"})}/>
   <label>Answer (RU)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg' rows={3}{...register("answer_ru",{required:"Category-en"})}></textarea>
   <label >Question (DE)</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("question_de",{required:"Category-ru"})}/>
   <label>Answer (DE)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg' rows={3}{...register("answer_de",{required:"Category-en"})}></textarea>
   <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
   onClick={handleSubmit(postFaq)}>Add Color</div>
   {loading?(<div className='loader'></div>):""}
   </form>
   </div>
   </div>:""}
   {patchmodal?( 
   <form className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
   <div className='h-10/12 p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
   <div className='flex flex-col h-full justify-between gap-2'>
   <div className='flex items-center justify-between'><h3>Edit Color</h3>
   <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>{setPatchmodal(false);getFaq()}}>X</button></div>
   <label >Question (EN)</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("question_en",{required:"Category-en"})}/>
   <label>Answer (EN)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg' rows="3" {...register("answer_en",{required:"Category-en"})}></textarea>
   <label >Question (RU)</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("question_ru",{required:"Category-de"})}/>
   <label>Answer (RU)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg' rows={3}{...register("answer_ru",{required:"Category-en"})}></textarea>
   <label >Question (DE)</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("question_de",{required:"Category-ru"})}/>
   <label>Answer (DE)</label>
   <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg' rows={3}{...register("answer_de",{required:"Category-en"})}></textarea>
   <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
   onClick={handleSubmit(patchFaq)}>Edit Color</div>
   {loading?(<div className='loader'></div>):""}
   </div>
   </div>
   
   </form>):("")}
          <div className="">
           {loading?(<div className='loader'></div>):""}
           <div className='flex items-center justify-between'>
               <h2>FAQ Management</h2>
               <button className='btn-add' onClick={(e)=>{setFaqmodal(true),reset()}}>Add FAQ</button>
           </div>
           {faq.length>0?( <div className="h-[92vh] max-w-screen overflow-scroll bg-gray-100 p-6">
              <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg">
                <thead className="bg-gray-200 text-gray-700">
                  <tr>
                    
                    <th className="py-2 px-4 border">№</th>
                    <th className="py-2 px-4 border">Question ENG</th>
                    <th className="py-2 px-4 border">Answer Eng</th>
                    <th className="py-2 px-4 border">Action</th>
                  </tr>
                </thead>
                
                <tbody className="text-gray-800">    
                    {faq.map((todo,index)=>(
                        
                  <tr className="hover:bg-gray-50" key={todo?.id || index}>
                    <td className="py-2 px-4 border-b text-center">{index+1}</td>
                    <td className="py-2 px-4 border-b text-center">{todo?.question_en}</td>
                    <td className="py-2 px-4 border-b text-center">{todo?.answer_en}</td>
                    <td className="py-2 px-4 border-b justify-center flex items-center gap-1.5"><button className='bg-red-500 text-white cursor-pointer rounded-full px-3 py-1' onClick={(e)=>deleteFaq(todo.id)}>delete</button>
                    <button className='bg-yellow-400 text-white cursor-pointer rounded-full px-3 py-1'onClick={(e)=>{setPatchmodal(true);setId(todo)}}>edit</button></td>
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
export default Questions