import React from 'react'
import { useState, useEffect } from 'react';
import { API } from '../../Components/api/api';
import {useForm} from 'react-hook-form'
const Category = () => {
 const [category, setCategory] = useState([]);
 const [catmodal, setCatmodal] = useState(false);
 const [patchmodal, setPatchmodal] = useState(false);
 const [loading, setLoading]= useState(false);
 const [idcategory, setId]= useState();
 const {register, handleSubmit,setValue,reset}= useForm()  
 const getCategory = async () => {
  setLoading(true);
     try {
       const res = await API.get("/api/category");
      
       
       setCategory(res.data.data);
     } catch (error) {
       console.log(error);
     } finally {
      setLoading(false);
         
     }
   };

   const postCategory = async (data) => {
    setLoading(true);
    try {
      const res = await API.post("/api/category",{
        name_en:data.name_en,
        name_de:data.name_de,
        name_ru:data.name_ru
      });
     setCatmodal(false);
     getCategory();
     reset(); 
      
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
        
    }
  };
  const deleteCategory = async (id) => {
    setLoading(true);
    try {
      const res = await API.delete(`/api/category/${id}`);
     setCatmodal(false);
     getCategory();
      
      
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
        
    }
  };

  const patchCategory = async (data) => {
    setLoading(true);
    try {
      const res = await API.patch(`/api/category/${idcategory.id}`,{
        name_en:data.name_en,
        name_de:data.name_de,
        name_ru:data.name_ru
      });
     setPatchmodal(false);
     getCategory();
     reset(); 
      
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      
        
    }
  };

   useEffect(() => {
     getCategory();
   }, []);

   useEffect(() => {
    if (idcategory) {
      setValue("name_en", idcategory.name_en || "");
      setValue("name_ru", idcategory.name_ru || "");
      setValue("name_de", idcategory.name_de || "");
    }
  }, [idcategory, setValue]);
   return (
     <>
{catmodal? 
<div className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
<div className='h-10/12 p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
<form className='flex flex-col h-full justify-between gap-2'>
<div className='flex items-center justify-between'><h3>Add Category</h3>
<button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>(setCatmodal(false))}>X</button></div>
<label >Category Name (EN)</label>
<input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("name_en",{required:"Category-en"})}/>
<label >Category Name (RU)</label>
<input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("name_ru",{required:"Category-de"})}/>
<label >Category Name (DE)</label>
<input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("name_de",{required:"Category-ru"})}/>
<div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
onClick={handleSubmit(postCategory)}>Add Category</div>
{loading?(<div className='loader'></div>):""}
</form>
</div>
</div>:""}
{patchmodal?( 
<form className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
<div className='h-10/12 p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
<div className='flex flex-col h-full justify-between gap-2'>
<div className='flex items-center justify-between'><h3>Edit Category</h3>
<button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>{setPatchmodal(false);getCategory()}}>X</button></div>
<label >Category Name (EN)</label>
<input  className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("name_en")}/>
<label >Category Name (RU)</label>
<input placeholder='ll' className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("name_ru")}/>
<label >Category Name (DE)</label>
<input placeholder='hh' className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="text" {...register("name_de")}/>
<div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
onClick={handleSubmit(patchCategory)}>Edit Category</div>
{loading?(<div className='loader'></div>):""}
</div>
</div>

</form>):("")}
       <div className="">
        {loading?(<div className='loader'></div>):""}
        <div className='flex items-center justify-between'>
            <h2>Category</h2>
            <button className='btn-add' onClick={(e)=>{setCatmodal(true),reset()}}>Add Categegory</button>
        </div>
         <div className="h-[90vh] max-w-screen overflow-scroll bg-gray-100 p-6">
           <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg">
             <thead className="bg-gray-200 text-gray-700">
               <tr>
                 
                 <th className="py-2 px-4 border">№</th>
                 <th className="py-2 px-4 border">Title ENG</th>
                 <th className="py-2 px-4 border">Title RU</th>
                 <th className="py-2 px-4 border">Title DE</th>
                 <th className="py-2 px-4 border">Action</th>
               </tr>
             </thead>
             
             <tbody className="text-gray-800">    
                 {category.map((todo,index)=>(
                     
               <tr className="hover:bg-gray-50" key={todo?.id || index}>
                 <td className="py-2 px-4 border-b text-center">{index+1}</td>
                 <td className="py-2 px-4 border-b text-center">{todo?.name_en}</td>
                 <td className="py-2 px-4 border-b text-center">{todo?.name_ru}</td>
                 <td className="py-2 px-4 border-b max-h-24 text-center">{todo?.name_de}</td>
                 <td className="py-2 px-4 border-b justify-center flex items-center gap-1.5"><button className='bg-red-500 text-white cursor-pointer rounded-full px-3 py-1' onClick={(e)=>deleteCategory(todo.id)}>delete</button>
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
 
export default Category