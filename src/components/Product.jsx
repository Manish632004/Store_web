import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import {add ,remove} from "../redux/Slices/CartSlice";
import { toast } from "react-hot-toast";


const Product = ({post}) => {

  const cart = useSelector((state)=>state.cart)
  const dispatch = useDispatch()

  const addToCart = ()=>{
    dispatch(add(post))
    toast.success("Item added to Cart")
  }

  const removeFromCart = ()=>{
    dispatch(remove(post.id))
    toast.success("Item removed from Cart")
  }
  return (
  <div className="flex flex-col items-center shadow-md hover:shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] p-4 rounded-xl hover:scale-110 transition duration-200 ease-in gap-3 mt-10">
    <div>
      <p className="text-gray-700 font-semibold  text-lg text-left truncate w-40 mt-1">{post.title}</p>
    </div>
    <div>
      <p className="w-40 text-gray-400 font-normal text-[10px] text-left">{post.description.split(" ").slice(0,10).join(" ") + "..."}</p>
    </div>
    <div className="h-[180px]">
      <img src={post.image} alt="" className="h-full w-full" />
    </div>
    <div className="flex justify-between gap-12 items-center w-full mt-5">
    <div>
      <p className="text-green-600 font-semibold">${post.price}</p>
    </div>
    {
      cart.some((p)=>p.id == post.id)?
      (
        <button onClick={removeFromCart}
        className="text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[12px] p-1 px-3 uppercase hover:bg-gray-700 hover:text-white transtion duration-300 ease-in-out">
          Remove Item</button>
      )
      :(
        <button onClick={addToCart}
        className="text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[12px] p-1 px-3 uppercase hover:bg-gray-700 hover:text-white transtion duration-300 ease-in-out">Add Item</button>
      )
    }
    </div>
  </div>
  )
};

export default Product;
