import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useState,useEffect } from "react";

const Cart = () => {

  const cart  = useSelector((state)=>state.cart);
  const [totalAmount,setTotalAmount] =useState(0);

  useEffect(()=>{
    setTotalAmount(cart.reduce((acc,curr)=> acc+curr.price,0))
  },[cart])


  return (
  <div className="flex  max-w-6xl mx-auto mb-5" >
    <div className="flex items-center  justify-center h-screen w-full ">
    {
      cart.length > 0 ? (
      <div className="flex space-x-20">
        <div>
          {
            cart.map ((item,index) =>{
              return <CartItem key={item.id} item={item} itemIndex={index}/>
            })
          }
        </div>
        <div className="flex flex-col gap-y-80 max-w-3xl mr-20 mt-20">
          
        <div className="flex flex-col">
          
          <div className="text-green-700 font-semibold text-xl uppercase">Your Cart</div>
          <div className="text-green-700 mt-3 font-semibold text-5xl uppercase">Summary</div>
          <p className="mt-3">
            <span className="text-gray-800 font-semibold text-lg">Total Items: {cart.length}</span>
          </p>
        
      </div>

      <div className="flex flex-col ">
        <p className="text-gray-600 font-semibold text-lg">Total Amount: <span className="text-gray-900">${totalAmount.toFixed(2)}</span></p>
        <button className="bg-green-700 px-20 mt-5 text-gray-100 py-2 font-semibold text-lg p-2 rounded-md">Checkout Now</button>
      </div>
        </div>

        
      </div>
      ):
      (
        
          <div className="flex flex-col justify-center items-center">
          <h1 className="text-2xl font-semibold">Cart Empty</h1>
          <Link to="/">
          <button className="bg-green-700 px-20 mt-5 text-gray-100 py-2 font-semibold text-lg p-2 rounded-md">Shop Now</button>
          </Link>
        
        </div>
        
      )
}
    </div>
  </div>
);
};

export default Cart;
