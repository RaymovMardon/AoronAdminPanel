import React from 'react'

import img1 from '../Questions/img/noData.png'
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { API } from '../../Components/api/api';
import './news.css'
import axios from 'axios';
const News = () => {
  const token= localStorage.getItem("token")
  const [file, setFile] = useState(null);
  const [news, setNews] = useState([]);
  const [newsmodal, setNewsmodal] = useState(false);
  const [patchmodal, setPatchmodal] = useState(false);
  const [loading, setLoading]= useState(false);
  const [idnews, setId]= useState();
  const {register, handleSubmit,setValue,reset}= useForm()  
  const getNews = async () => {
   setLoading(true);
      try {
        const res = await API.get("/api/news");
       
        
        setNews(res.data.data);
      } catch (error) {
        console.log(error);
      } finally {
       setLoading(false);
          
      }
    };
    
    const postNews = async (data) => {
      setLoading(true);
      const dataForm = new FormData();
      dataForm.append("file", file);
      dataForm.append("title_en", data.title_en);
      dataForm.append("title_ru", data.title_ru);
      dataForm.append("title_de", data.title_de);
      dataForm.append("description_en", data.description_en);
      dataForm.append("description_ru", data.description_ru);
      dataForm.append("description_de", data.description_de);
    
      try {
        const res = await axios.post("https://testaoron.limsa.uz/api/news", dataForm, {
         headers: {
           Authorization: `Bearer ${token}`, // Исправлено: строка шаблона
            "Content-Type": "multipart/form-data", // Ключ в кавычках
         },
       });
        setNewsmodal(false);
        getNews();
        reset();
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
   const deleteNews = async (id) => {
     setLoading(true);
     try {
       const res = await API.delete(`/api/news/${id}`);
      setNewsmodal(false);
      getNews();
       
       
     } catch (error) {
       console.log(error);
     } finally {
       setLoading(false);
         
     }
   };
 
   const patchNews = async (data) => {
    setLoading(true);
    const dataForm = new FormData();
    dataForm.append("file", file);
    dataForm.append("title_en", data.title_en);
    dataForm.append("title_ru", data.title_ru);
    dataForm.append("title_de", data.title_de);
    dataForm.append("description_en", data.description_en);
    dataForm.append("description_ru", data.description_ru);
    dataForm.append("description_de", data.description_de);
  
    try {
      const res = await axios.patch(`https://testaoron.limsa.uz/api/news/${idnews.id}`, dataForm, {
       headers: {
         Authorization: `Bearer ${token}`, // Исправлено: строка шаблона
          "Content-Type": "multipart/form-data", // Ключ в кавычках
       },
     });
      setPatchmodal(false);
      getNews();
      reset(); 
       
     } catch (error) {
       console.log(error);
     } finally {
       setLoading(false);
       
         
     }
   };
 
    useEffect(() => {
      getNews();
    }, []);
 
    useEffect(() => {
     if (idnews) {
  
       //setValue("phone_number", idcontact.phone || "");
       setValue("email", idnews.file || "");
       setValue("description_en",idnews.description_en  || "");
       setValue("description_ru",idnews.description_ru || "");
       setValue("description_de",idnews.description_de  || "")
       setValue("title_en",idnews.title_en  || "")
       setValue("title_ru",idnews.title_ru  || "")
       setValue("title_de",idnews.title_de  || "")
     }
   }, [idnews, setValue]);
    return (
      <>
 {newsmodal? 
 <div className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
 <div className='h-10/12 p-8 m-auto overflow-scroll rounded-lg shadow-md w-10/12 justify-center bg-white'> 
 <form className='flex flex-col h-[760px] justify-between gap-2'>
 <div className='flex items-center justify-between'><h3>Add News</h3>
 <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>(setNewsmodal(false))}>X</button></div>
 <label >Title en</label>
 <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("title_en",{required:"Category-de"})}/>
 <label>Title ru</label>
 <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3} {...register("title_ru",{required:"Category-en"})}></textarea>
 <label >Title de</label>
 <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("title_de",{required:"Category-en"})}></textarea>
 <label>Description en</label>
 <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("description_en",{required:"Category-en"})}></textarea>
 <label>Description ru</label>
 <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("description_ru",{required:"Category-en"})}></textarea>
 <label>Description de</label>
 <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("description_de",{required:"Category-en"})}></textarea>
 <label>Upload Image</label>
 <input type="file" className='border-gray-300 outline-blue-300 border p-2 rounded-lg' onChange={(e)=>(setFile(e.target.files[0]))}/>
 <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
 onClick={handleSubmit(postNews)}>Add News</div>
 {loading?(<div className='loader'></div>):""}
 </form>
 </div>
 </div>:""}
 {patchmodal?( 
 <form className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
 <div className='h-10/12 overflow-scroll p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
 <div className='flex flex-col h-[760px] justify-between gap-2'>
 <div className='flex items-center justify-between'><h3>Edit Contact</h3>
 <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>(setPatchmodal(false))}>X</button></div>
 <label >Title en</label>
 <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("title_en",{required:"Category-de"})}/>
 <label>Title ru</label>
 <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3} {...register("title_ru",{required:"Category-en"})}></textarea>
 <label >Title de</label>
 <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("title_de",{required:"Category-en"})}></textarea>
 <label>Description en</label>
 <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("description_en",{required:"Category-en"})}></textarea>
 <label>Description ru</label>
 <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("description_ru",{required:"Category-en"})}></textarea>
 <label>Description de</label>
 <textarea className='border-gray-300 outline-blue-300 border p-2 rounded-lg'cols={3} rows={3}{...register("description_de",{required:"Category-en"})}></textarea>
 <label>Upload Image</label>
 <input type="file" className='border-gray-300 outline-blue-300 border p-2 rounded-lg' onChange={(e)=>(setFile(e.target.files[0]))}/>
 <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
 onClick={handleSubmit(patchNews)}>Edit Color</div>
 {loading?(<div className='loader'></div>):""}
 </div>
 </div>
 
 </form>):("")}
        <div className="">
         {loading?(<div className='loader'></div>):""}
         <div className='flex items-center justify-between'>
             <h2>News</h2>
             <button onClick={(e)=>{setNewsmodal(true),reset()}}>Add News</button>
         </div>
         {news.length>0?( <div className="h-[92vh] max-w-screen overflow-scroll bg-gray-100 p-6">
            <table className="min-w-full table-auto bg-white border border-gray-200 shadow-md rounded-lg">
              <thead className="bg-gray-200 text-gray-700">
                <tr>
                  
                  <th className="py-2 px-4 border">№</th>
                  <th className="py-2 px-4 border">Image</th>
                  <th className="py-2 px-4 border">Title:</th>
                  <th className="py-2 px-4 border">Description</th>
                  <th className="py-2 px-4 border">Action</th>
                </tr>
              </thead>
              
              <tbody className="text-gray-800">    
                  {news.map((todo,index)=>(
                      
                <tr className="h-[200px] hover:bg-gray-50" key={todo?.id || index}>
                  <td className="py-2 px-4 border-b text-center">{index+1}</td>
                  <td className="py-2 px-4 border-b text-center"><div className="img-info"><img src={`https://testaoron.limsa.uz/${todo?.image}`} alt="img" /></div></td>
                  <td className="py-1 px-1 border-b text-center"><div className='max-h-[200px] w-[145px] overflow-auto'>{todo?.title_en}</div></td>
                  <td className="py-1 px-1 border-b text-center"><div className='max-h-[200px] w-auto overflow-auto'>{todo?.description_en}</div></td>
                  <td className="py-2 px-4 border-b flex justify-center items-center gap-1.5"><button className='bg-red-500 text-white cursor-pointer rounded-full px-4 py-2' onClick={(e)=>deleteNews(todo.id)}>delete</button>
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

export default News