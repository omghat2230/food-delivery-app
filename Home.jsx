import React, { useContext } from 'react'
import Navbar from '../components/Navbar'
import Categories from '../Category'
import Card from '../components/Card'
import { food_items } from '../food'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";
import { MdTranslate } from 'react-icons/md'
import Card2 from '../components/Card2'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify';

const Home = () => {
  const { cate, setcate, input,showCart,setShowCart } = useContext(dataContext)

  function filter(category) {
    if (category === "All") {
      setcate(food_items)
    } else {
      const newList = food_items.filter(
        item => item.food_category === category.toLowerCase()
      )
      setcate(newList)
    }
  }

 let items = useSelector(state=>state.cart)
 let subtotal =  items.reduce((total,item)=>total+item.qty*item.price,0)
 let deiliverFee = 20;
 let taxes = subtotal*0.5/100;
 let total = subtotal + deiliverFee + taxes


  return (
    <div className='bg-slate-300 w-full min-h-screen'>
      <Navbar />

      {/* SHOW CATEGORIES ONLY WHEN NOT SEARCHING */}
      {!input && (
        <div className='w-full flex flex-wrap justify-center gap-4 items-center mt-5'>
          {Categories.map((item, index) => (
            <div
              key={index}
              onClick={() => filter(item.name)}
              className='w-32 h-36 bg-white flex flex-col items-center gap-5 p-5 text-gray-700 rounded-md shadow-xl hover:bg-amber-200 cursor-pointer transition-all'
            >
              {item.image}
              <p className="text-sm text-center">{item.name}</p>  
            </div>
          ))}
        </div>
      )}

      {/* ALWAYS SHOW CARDS */}
      <div className='w-full flex flex-wrap gap-4 pt-8 pb-8 justify-center'>
       {cate.length > 0 ? (
        cate.map(item => (
        <Card
        key={item.id}
        name={item.food_name}
        image={item.food_image}
        price={item.price}
        id={item.id}
        type={item.food_type}
      />
      ))
      ) : (
      <div>No food found.</div>
      )}
        
      </div>
      <div className={`md:w-[40vw] w-full h-full fixed top-0 right-0 flex flex-col items-center bg-white shadow-xl p-5 transition-all duration-500 overflow-auto cursor-pointer ${showCart?"translate-x-0":"translate-x-full"}`}>
        <header className='w-full flex justify-between items-center'>
          <span className='text-green-500 font-medium'>Order items</span>
          <RxCross2 w-20 h-20 className='text-green-500 font-bold cursor-pointer hover:bg-gray-400' onClick={()=>setShowCart(false)}/>
        </header>
        {items.length>0?<>
        <div className='w-full mt-8 flex flex-col gap-5'>
          {items.map((item)=>(
            <Card2 name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty} />
          ))}
        </div>
        <div className='w-full border-t-2 border-b-2 border-gray-400 mt-8 flex flex-col gap-2 p-8'>
          <div className='w-ful flex justify-between items-center'>
            <span className='text-md text-gray-500'>Subtotal</span>
            <span className='text-md text-green-400'> Rs {subtotal}/-</span>
          </div>

          <div className='w-full flex justify-between items-center'>
            <span className='text-md text-gray-500'>Delivery Fee</span>
            <span className='text-md text-green-400'> Rs {deiliverFee}/-</span>
          </div>  

          <div className='w-full flex justify-between items-center'>
            <span className='text-md text-gray-500'>Taxes</span>
            <span className='text-md text-green-400'> Rs {taxes}/-</span>
          </div>
        </div>

        <div className='w-full flex justify-between p-5'>
          <span className='text-2xl text-gray-500'>Total</span>
          <span className='text-2xl text-green-400'> Rs {total}/-</span>
        </div>

        <button className='w-100 h-10 bg-green-600 rounded-lg cursor-pointer text-white hover:bg-green-300 transition-all' onClick={()=>{
          toast.success('Order Sucessfully Placed');
        }}> place Order </button>
      </>:<div className='text-green-500 p-10 text-2xl font-bold text-center'>No placed Order Yet! please Add to cart..</div>}
         
      </div>

    </div>
  )
}

export default Home
