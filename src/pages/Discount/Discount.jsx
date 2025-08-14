import React from 'react'
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { API } from '../../Components/api/api';
const Discount = () => {
   
   const [discound, setDiscount] = useState([]);
   const [dismodal, setDismodal] = useState(false);
   const [patchmodal, setPatchmodal] = useState(false);
   const [loading, setLoading]= useState(false);
   const [iddiscount, setId]= useState();
   const [checkboxx, setCheck]= useState(false);
   const [number, setNumber]= useState(false);
   const {register, handleSubmit,setValue,reset}= useForm()  
   const getDiscount = async () => {
    setLoading(true);
       try {
         const res = await API.get("/api/discount");
        
         
         setDiscount(res.data.data);
       } catch (error) {
         console.log(error);
       } finally {
        setLoading(false);
           
       }
     };
  
     const postDiscount = async (data) => {
        console.log(number,data);
        
      setLoading(true);
      
      try {
        const res = await API.post("/api/discount",{
        discount:Number(data.discount),
        started_at:data.started_at,
        finished_at:data.finished_at,
        status:checkboxx,
        });
       setDismodal(false);
       getDiscount();
       reset(); 
        
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
          
      }
    };
    const deleteDiscount = async (id) => {
      setLoading(true);
      try {
        const res = await API.delete(`/api/discount/${id}`);
       setDismodal(false);
       getDiscount();
        
        
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
          
      }
    };
  
    const patchDiscount = async (data) => {
      setLoading(true);
      try {
        const res = await API.patch(`/api/discount/${iddiscount.id}`,{
          discount:Number(data.discount),
          started_at:data.started_at,
          finished_at:data.finished_at,
          status:checkboxx,
        });
       setPatchmodal(false);
       getDiscount();
       reset(); 
        
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
        
          
      }
    };
  
     useEffect(() => {
       getDiscount();
     }, []);
  
     useEffect(() => {
      if (iddiscount) {
        setValue("discount", iddiscount.discount || "");
        setValue("started_at", iddiscount.started_at || "");
        setValue("finished_at", iddiscount.finished_at || "");
      }
    }, [iddiscount, setValue]);
     return (
       <>
  {dismodal? 
  <div className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
  <div className='h-10/12 p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
  <form className='flex flex-col h-full justify-between gap-2'>
  <div className='flex items-center justify-between'><h3>Add Discount</h3>
  <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>(setDismodal(false))}>X</button></div>
  <div className='flex flex-col'>
  <label >Discount (%)</label>
  <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="number" {...register('discount', {
            required: 'Поле обязательно',
            valueAsNumber: true, // Преобразует значение в число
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
          <div className='flex flex-col'>
  <label >Created Date</label>
  <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="date" {...register("started_at",{required:"Category-de"})}/>
  </div>
  <div className='flex flex-col'>
    <label >Finished Date</label>
  <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="date" {...register("finished_at",{required:"Category-ru"})}/>
  </div>
  <div className='flex item-center gap-4'>
  <input type="checkbox" onClick={(e)=>setCheck(!checkboxx)}/>
  <label>Active</label>
  </div>
  <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
  onClick={handleSubmit(postDiscount)}>Add Discount</div>
  {loading?(<div className='loader'></div>):""}
  </form>
  </div>
  </div>:""}
  {patchmodal?( 
  <form className='absolute w-full h-11/12 flex justify-center bg-gray-100'>
  <div className='h-10/12 p-8 m-auto rounded-lg shadow-md w-10/12 justify-center bg-white'> 
  <div className='flex flex-col h-full justify-between gap-2'>
  <div className='flex items-center justify-between'><h3>Edit Discount</h3>
  <button className='bg-red-500 cursor-pointer rounded-full px-3 py-1 text-white text-center' onClick={(e)=>{setPatchmodal(false);getCategory()}}>X</button></div>
  <div className='flex flex-col'>
  <label >Discount (%)</label>
  <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="number" {...register('discount', {
            required: 'Поле обязательно',
            valueAsNumber: true, // Преобразует значение в число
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
          <div className='flex flex-col'>
  <label >Created Date</label>
  <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="date" {...register("started_at",{required:"Category-de"})}/>
  </div>
  <div className='flex flex-col'>
    <label >Finished Date</label>
  <input className='border-gray-300 outline-blue-300 border p-2 rounded-lg' type="date" {...register("finished_at",{required:"Category-ru"})}/>
  </div>
  <div className='flex item-center gap-4'>
  <input type="checkbox" onClick={(e)=>setCheck(!checkboxx)}/>
  <label>Active</label>
  </div>
  <div className='bg-green-400 cursor-pointer rounded-lg p-2 text-white text-center'
  onClick={handleSubmit(patchDiscount)}>Edit Discount</div>
  {loading?(<div className='loader'></div>):""}
  </div>
  </div>
  
  </form>):("")}
         <div className="">
          {loading?(<div className='loader'></div>):""}
          <div className='flex items-center justify-between'>
              <h2>Discount</h2>
              <button className='btn-add' onClick={(e)=>{setDismodal(true),reset()}}>Add Discount</button>
          </div>
           <div className="h-[92vh] max-w-screen overflow-scroll bg-gray-100 p-6">
             <table className="min-w-full bg-white border border-gray-200 shadow-md rounded-lg">
               <thead className="bg-gray-200 text-gray-700">
                 <tr>
                   
                   <th className="py-2 px-4 border">№</th>
                   <th className="py-2 px-4 border">Discount (%)</th>
                   <th className="py-2 px-4 border">Created DATA</th>
                   <th className="py-2 px-4 border">Fineshed DATA</th>
                   <th className="py-2 px-4 border">Status</th>
                   <th className="py-2 px-4 border">Action</th>
                 </tr>
               </thead>
               
               <tbody className="text-gray-800">    
                   {discound.map((todo,index)=>(
                       
                 <tr className="hover:bg-gray-50" key={todo?.id || index}>
                   <td className="py-2 px-4 border-b text-center">{index+1}</td>
                   <td className="py-2 px-4 border-b text-center">{todo?.discount} %</td>
                   <td className="py-2 px-4 border-b text-center">{todo?.started_at}</td>
                   <td className="py-2 px-4 border-b max-h-24 text-center">{todo?.finished_at}</td>
                   <td className="py-2 px-4 border-b max-h-24 text-center">{todo?.status+""}</td>
                   <td className="py-2 px-4 border-b flex justify-center items-center gap-1.5"><button className='bg-red-500 text-white cursor-pointer rounded-full px-3 py-1' onClick={(e)=>deleteDiscount(todo.id)}>delete</button>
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

export default Discount