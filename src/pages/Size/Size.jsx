import React from 'react'
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { API } from '../../Components/api/api';
const Size = () => {
    const [size, setSize] = useState([]);
    const [sizemodal, setSizemodal] = useState(false);
    const [patchmodal, setPatchmodal] = useState(false);
    const [loading, setLoading]= useState(false);
    const [idsize, setId]= useState();
    const [checkboxx, setCheck]= useState(false);
    const [number, setNumber]= useState(false);
    const {register, handleSubmit,setValue,reset}= useForm()  
    const getSize = async () => {
     setLoading(true);
        try {
          const res = await API.get("/api/sizes");
         
          
          setSize(res.data.data);
        } catch (error) {
          console.log(error);
        } finally {
         setLoading(false);
            
        }
      };
   
      const postSize = async (data) => {
         
       setLoading(true);
       
       try {
         const res = await API.post("/api/sizes",{
         size:data.size,
         });
        setSizemodal(false);
        getSize();
        reset(); 
         
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);
           
       }
     };
     const deleteSize = async (id) => {
       setLoading(true);
       try {
         const res = await API.delete(`/api/sizes/${id}`);
        setSizemodal(false);
        getSize();
         
         
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);
           
       }
     };
   
     const patchSize = async (data) => {
       setLoading(true);
       try {
         const res = await API.patch(`/api/sizes/${idsize.id}`,{
          size:data.size,
         });
        setPatchmodal(false);
        getSize();
        reset(); 
         
       } catch (error) {
         console.log(error);
       } finally {
         setLoading(false);
         
           
       }
     };
   
      useEffect(() => {
        getSize();
      }, []);
   
      useEffect(() => {
       if (idsize) {
         setValue("size", idsize.size || "");
       }
     }, [idsize, setValue]);
      return (
        <>
   {sizemodal? 
   <div className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
   <div className='h-[250px] p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
   <form className='flex flex-col h-full justify-between gap-2'>
   <div className='flex items-center justify-between'><h3>Add Size</h3>
   <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>(setSizemodal(false))}>X</button></div>
   <div className='flex flex-col'>
   <label >Size</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="number" {...register('size', {
             required: 'Поле обязательно',
               min: {
               value: 0,
               message: 'Скидка не может быть меньше 0'
             },
             max: {
               value: 100,
               message: 'Скидка не может быть больше 100'
             }
           })}/>
           </div>
   <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
   onClick={handleSubmit(postSize)}>Add Size</div>
   {loading?(<div className='loader'></div>):""}
   </form>
   </div>
   </div>:""}
   {patchmodal?( 
   <form className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
   <div className='h-[250px] p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
   <div className='flex flex-col h-full justify-between gap-2'>
   <div className='flex items-center justify-between'><h3>Edit Size</h3>
   <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>{setPatchmodal(false);getSize()}}>X</button></div>
   <div className='flex flex-col'>
   <label >Size</label>
   <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="number" {...register('size', {
             required: 'Поле обязательно',
            
             min: {
               value: 0,
               message: 'Скидка не может быть меньше 0'
             },
             max: {
               value: 100,
               message: 'Скидка не может быть больше 100'
             }
           })}/>
           </div>
          
   <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
   onClick={handleSubmit(patchSize)}>Edit Size</div>
   {loading?(<div className='loader'></div>):""}
   </div>
   </div>
   
   </form>):("")}
          <div className="">
           {loading?(<div className='loader'></div>):""}
           <div className='flex items-center justify-between'>
               <h2>Size</h2>
               <button className='btn-add' onClick={(e)=>{setSizemodal(true),reset()}}>Add Size</button>
           </div>
            <div className="h-[92vh] max-w-screen overflow-scroll bg-gray-100 p-6">
              <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg">
                <thead className="bg-gray-200 text-gray-700">
                  <tr>
                    
                    <th className="py-2 px-4 border">№</th>
                    <th className="py-2 px-4 border">Sizes</th>
                    <th className="py-2 px-4 border">Action</th>
                  </tr>
                </thead>
                
                <tbody className="text-gray-800">    
                    {size.map((todo,index)=>(
                        
                  <tr className="hover:bg-gray-50" key={todo?.id || index}>
                    <td className="py-2 px-4 border-b text-center">{index+1}</td>
                    <td className="py-2 px-4 border-b text-center">{todo?.size}</td>
                    <td className="py-2 px-4 border-b justify-center flex items-center gap-1.5"><button className='bg-red-500 text-white cursor-pointer rounded-full px-3 py-1' onClick={(e)=>deleteSize(todo.id)}>delete</button>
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
 
export default Size