
import { MdOutlineDeleteForever } from "react-icons/md";
import { useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import { remove } from "../redux/Slices/CartSlice";

const CartItem = ({item, itemIndex}) => {

  const dispatch = useDispatch()
  const removeFromCart = ()=>{
    dispatch(remove(item.id))
    toast.success("Item Removed")
  }
  return (
  <div className="border-b-2 border-gray-700 py-5 px-10 max-w-2xl ">
    <div className="flex justify-between items-center space-x-10  ">
      <div className="h-[200px] ">
        <img src={item.image} alt="" className="h-full w-full object-contain" />
      </div>
      <div className="flex flex-col w-2/3 gap-y-4">
      <div className="flex flex-col gap-y-4">
        <h1 className="text-gray-700 font-semibold wrap text-lg text-left  ">{item.title}</h1>
        <h2 className="text-gray-600 font-normal text-[15px] text-left">{item.description.split(" ").slice(0,15).join(" ") + "..."}</h2>
      </div>
      <div className="flex justify-between">
        <p className="text-green-600 font-semibold">${item.price}</p>
        <div className="bg-red-300 rounded-full flex justify-center items-center p-1" onClick={removeFromCart}>
          <MdOutlineDeleteForever className="text-xl"/></div>
      </div>
    
      </div>
    </div>
  </div>
  )
}

export default CartItem;
