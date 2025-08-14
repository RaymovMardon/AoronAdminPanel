import React from 'react'
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { API } from '../../Components/api/api';
hhconst Colors = () => {
    const [colors, setColor] = useState([]);
    const [colmodal, setColmodal] = useState(false);
    const [patchmodal, setPatchmodal] = useState(false);
    const [loading, setLoading]= useState(false);
    const [idcolors, setId]= useState();
    const {register, handleSubmit,setValue,reset}= useForm()  
    const getColor = async () => {
     setLoading(true);
        try {
          const res = await API.get("/api/colors");
          setColor(res.data.data);
        } catch (error) {
          console.log(error);
        } finally {
         setLoading(false);    
        }
      };
      const postColor = async (data) => {
       setLoading(true);
       try {
         const res = await API.post("/api/colors",{
           name_en:data.name_en,
           name_de:data.name_de,
           name_ru:data.name_ru
         });
        setColmodal(false);
        getColor();
        reset(); 
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);
       }
     };
     const deleteColor = async (id) => {
       setLoading(true);
       try {
         const res = await API.delete(`/api/colors/${id}`);
        setColmodal(false);
        getColor();
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);    
       }
     };
     const patchColor = async (data) => {
       setLoading(true);
       try {
         const res = await API.patch(`/api/colors/${idcolors.id}`,{
           name_en:data.name_en,
           name_de:data.name_de,
           name_ru:data.name_ru
         });
        setPatchmodal(false);
        getColor();
        reset(); 
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);    
       }
     };
      useEffect(() => {
        getColor();
      }, []);
      useEffect(() => {
       if (idcolors) {
         setValue("color_en", idcolors.color_en || "");
         setValue("color_ru", idcolors.color_ru || "");
         setValue("color_de", idcolors.color_de || "");
       }
     }, [idcolors, setValue]);
      return (
        <>
   {colmodal? 
   <div className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
   <div className='h-10/12 p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
   <form className='flex flex-col h-full justify-between gap-2'>
   <div className='flex items-center justify-between'><h3>Add Color</h3>
   <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>(setColmodal(false))}>X</button></div>
   <label >Color Name (EN)</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("color_en",{required:"Category-en"})}/>
   <label >Color Name (RU)</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("color_ru",{required:"Category-de"})}/>
   <label >Color Name (DE)</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("color_de",{required:"Category-ru"})}/>
   <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
   onClick={handleSubmit(postColor)}>Add Color</div>
   {loading?(<div className='loader'></div>):""}
   </form>
   </div>
   </div>:""}
   {patchmodal?( 
   <form className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
   <div className='h-10/12 p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
   <div className='flex flex-col h-full justify-between gap-2'>
   <div className='flex items-center justify-between'><h3>Edit Color</h3>
   <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>{setPatchmodal(false);getColor()}}>X</button></div>
   <label >Color Name (EN)</label>
   <input  className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("color_en")}/>
   <label >Color Name (RU)</label>
   <input placeholder='ll' className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("color_ru")}/>
   <label >Color Name (DE)</label>
   <input placeholder='hh' className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("color_de")}/>
   <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
   onClick={handleSubmit(patchColor)}>Edit Color</div>
   {loading?(<div className='loader'></div>):""}
   </div>
   </div>
   </form>):("")}
          <div className="">
           {loading?(<div className='loader'></div>):""}
           <div className='flex items-center justify-between'>
               <h2>Colors</h2>
               <button className='btn-add' onClick={(e)=>{setColmodal(true),reset()}}>Add Categegory</button>
           </div>
            <div className="h-[92vh] max-w-screen overflow-scroll bg-gray-100 p-6">
              <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg">
                <thead className="bg-gray-200 text-gray-700">
                  <tr>
                    <th className="py-2 px-4 border">№</th>
                    <th className="py-2 px-4 border">Color ENG</th>
                    <th className="py-2 px-4 border">Color RU</th>
                    <th className="py-2 px-4 border">Color DE</th>
                    <th className="py-2 px-4 border">Action</th>
                  </tr>
                </thead>
                <tbody className="text-gray-800">    
                    {colors.map((todo,index)=>(
                  <tr className="hover:bg-gray-50" key={todo?.id || index}>
                    <td className="py-2 px-4 border-b text-center">{index+1}</td>
                    <td className="py-2 px-4 border-b text-center">{todo?.color_en}</td>
                    <td className="py-2 px-4 border-b text-center">{todo?.color_ru}</td>
                    <td className="py-2 px-4 border-b max-h-24 text-center">{todo?.color_de}</td>
                    <td className="py-2 px-4 border-b justify-center flex items-center gap-1.5"><button className='bg-red-500 text-white cursor-pointer rounded-full px-3 py-1' onClick={(e)=>deleteColor(todo.id)}>delete</button>
                    <button className='bg-yellow-400 text-white cursor-pointer rounded-full px-3 py-1'onClick={(e)=>{setPatchmodal(true);setId(todo)}}>edit</button></td>
                    </tr>
                ))}
                </tbody> 
              </table>
            </div>
          </div>
        </>
      );
    };
export default Colors