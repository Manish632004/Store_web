import { FaShoppingCart } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {

  const cart = useSelector((state)=>state.cart);
  // console.log("cart.length");
  // console.log(cart.length);
  return (
    <div className="bg-slate-900">

      <nav className="flex justify-between items-center h-20 max-w-6xl mx-auto md:p-5 sm:p-4 ">
        <NavLink to="/">
          <div>
          <img src="logo.png" alt="" className="h-14 "/>
          </div>
        </NavLink>
        <div className="flex  items-center font-medium text-slate-100  space-x-6 ">
          <NavLink to="/" className="">
          <p>Home</p>
          </NavLink>
          <NavLink to="/cart">
          <div className="relative">
            <FaShoppingCart className="text-2xl" />
            {
              cart.length > 0 &&
              <span className="absolute -top-1 -right-2 bg-green-600 text-xs w-5 h-5 rounded-full flex justify-center items-center animate-bounce text-white">{cart.length}</span>
            }
            </div>
          </NavLink>
          
        </div>
      </nav>


    </div>
  )
};

export default Navbar;
