import { useState } from "react";
import Spinner from "../components/Spinner";
import Product from "../components/Product";
import { useEffect } from "react";

const Home = () => {
  const API_URL = "https://fakestoreapi.com/products";

  const [loading , setLoading] = useState(false)
  const [posts,setPosts] = useState([])

  async function fetchProductData (){
    setLoading(true)
    try{
      const response = await fetch(API_URL)
      const data = await response.json()
      console.log("printing api response ")
      console.log(data)
      setPosts(data)
    }
    catch(e){
      console.log( "Error aagya ji",e)
    }
    
    setLoading(false)
  }

  useEffect(()=>{
    fetchProductData();
  },[])

  return (
    <div >
      {
        loading ? (<Spinner/>):
        posts.length > 0?
        (
          <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 xs:grid-cols-1 max-w-6xl mx-auto gap-x-4 gap-y-6 mt-10 mb-10 md:p-8 sm:p-5">
            {posts.map((post)=>(
              <Product key ={post.id} post ={post}/>
            ))}
          </div>
        ):
        (
          <div className="flex justify-center items-center">
            <p>No Data Found</p>
          </div>
        )
        

      }
    </div>
  );
};

export default Home;
