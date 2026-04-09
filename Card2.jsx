import React from 'react'
import image1 from '../assets/image1.avif'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { IncreaseQty, DecreaseQty, RemoveItem } from '../redux/cardSlice';

const Card2 = ({name,id,price,image,qty}) => {

  let dispatch = useDispatch()

  return (
    <div className='w-full h-30 p-2 shadow-xl rounded-lg flex justify-between'>
      
      <div className='w-80 h-full flex gap-5'>
        
        <div className='w-45 h-full overflow-hidden'>
          <img
            className='object-cover w-full h-full rounded-lg'
            src={image}
            alt=""
          />
        </div>

        <div className='w-25 h-full flex flex-col gap-4'>
          <div className='text-lg text-gray-600 font-bold'>
            {name}
          </div>

          <div className='w-25 h-9 flex rounded-lg shadow-lg overflow-hidden border-2 border-green-600 cursor-pointer'>
            <button onClick={() => dispatch(DecreaseQty(id))}
              className='w-12 h-full bg-white flex justify-center items-center font-bold text-green-500 cursor-pointer hover:bg-gray-500'>
              -
            </button>

            <span className='w-15 h-full bg-slate-200 font-semibold text-green-500 flex justify-center items-center'>
              {qty}
            </span>

            <button className='w-12 h-full bg-white flex justify-center items-center font-bold text-green-500 cursor-pointer hover:bg-gray-500' onClick={() => dispatch(IncreaseQty(id))}>
              +
            </button>
          </div>
        </div>

      </div>

      <div className='flex flex-col justify-start items-end gap-12' >
        <span className='text-green-500 text-xl font-semibold'> Rs {price *qty}/-</span>
        <RiDeleteBin6Line className='text-red-700 text-xl' onClick={()=>dispatch(RemoveItem(id))}/>
      </div>
    </div>
  )
}

export default Card2
