import React, { useEffect, useState } from "react";
import { API } from "../../Components/api/api";

const Products = () => {
  const [product, setProduct] = useState([]);
  const getProduct = async () => {
    try {
      const res = await API.get("/api/product");
     
      
      setProduct(res.data.data.products);
    } catch (error) {
      console.log(error);
    } finally {
      
        
    }
  };
  useEffect(() => {
    getProduct();
  }, []);
  return (
    <>
      <div className="">
        <div className="h-[92vh] max-w-screen overflow-scroll bg-gray-100 p-6">
          <table className="min-w-full table-auto bg-white border border-gray-200 shadow-md rounded-lg">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                
                <th className="py-2 px-4 border">№</th>
                <th className="py-2 px-4 border">Images</th>
                <th className="py-2 px-4 border">Title</th>
                <th className="py-2 px-4 border">Description</th>
                <th className="py-2 px-4 border">Price</th>
                <th className="py-2 px-4 border">Category</th>
                <th className="py-2 px-4 border">Colors</th>
                <th className="py-2 px-4 border">Sizes</th>
                <th className="py-2 px-4 border">Discount</th>
                <th className="py-2 px-4 border">Materials</th>
                <th className="py-2 px-4 border">Actions</th>
              </tr>
            </thead>
            
            <tbody className="text-gray-800">    
                {product.map((todo,index)=>(
                    
              <tr className="max-h-[200px] hover:bg-gray-50" key={todo?.id || index}>
                <td className="py-2 px-4 border-b text-center">{index+1}</td>
                <td className="py-2 px-4 border-b"><div className="img-info"><img src={`https://testaoron.limsa.uz/${todo?.images}`} alt="img" /></div></td>
                <td className="py-2 px-4 border-b">{todo?.title_en}</td>
                <td className="py-1 px-1 border-b"><div className=' max-h-[200px] w-[150px] overflow-auto'>{todo?.description_en}</div></td>
                <td className="py-2 px-4 border-b">{todo?.price}</td>
                <td className="py-2 px-4 border-b">{todo?.category.name_ru}</td>
                <td className="py-2 px-4 border-b">{todo?.colors.map((i)=>(i.color_en+", "))}</td>
                <td className="py-2 px-4 border-b">{todo.sizes.map((i)=>(i.size+", "))}</td>
                <td className="py-2 px-4 border-b">{todo?.discount.discount}</td>
                <td className="py-2 px-4 border-b">{/*todo?.materials*/}</td>
                <td className="py-2 px-4 border-b"></td>
              </tr>
            ))}
            </tbody>
              
            
          </table>
        </div>
      </div>
    </>
  );
};

export default Products;
