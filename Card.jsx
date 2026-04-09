import React from 'react'
import image1 from '../assets/image1.avif'
import { GiChickenOven } from "react-icons/gi";
import { LuLeafyGreen } from "react-icons/lu";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cardSlice';
import { toast } from 'react-toastify';


const Card = ({name,image,id,price,type}) => {

  let dispatch=useDispatch()
  return (
    <div className='h-95 w-62 bg-white p-3 rounded-md flex flex-col gap-2 shadow-lg hover:border-2 border-green-600'>
      <div className='w-full h-60 overflow-hidden rounded-md'>
        <img className='object-cover' src={image} alt="" />
      </div>
      <div className='text-2xl font-semibold'>
        {name}
      </div>
      <div className='w-full flex justify-between items-center'>
        <div className='text-green-700 font-bold'>
          RS {price}/-
        </div>
        <div className='flex justify-center items-center gap-3 text-green-700 font-medium'>
          {type==="veg" ? <LuLeafyGreen />:<GiChickenOven /> }
          
          {type}
        </div>
      </div>
      <button
      className='w-full p-3 bg-green-700 rounded-lg cursor-pointer hover:bg-green-300 transition-all text-white'
      onClick={() => {
      dispatch(AddItem({ id, name, price, image, qty: 1 }));
      toast.success('Item added to cart');
      }}
      >
      Add to Cart
      </button>
    </div>
  )
}

export default Card
