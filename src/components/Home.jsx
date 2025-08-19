import React, { useEffect, useState } from 'react'
import Spinner from './Spinner';
import Product from './Product';
const Home = () => {
    
    const API_URL="https://fakestoreapi.com/products";
    const [loading, setLoading] = useState(false);
    const [posts, setPosts] = useState([])



    async function fetchProductData(){
        setLoading(true);
        try{
            const res=await fetch(API_URL);
            const data=await res.json();
            setPosts(data);

        }   
        catch(error){
            console.log("ERROR OCCURED")
            setPosts([]);
        }
        setLoading(false);  
    }
    useEffect(() => {
        fetchProductData();
    }, [])
    
  return (
    <div>
      {
        loading?<Spinner/>:
        posts.length>0?
        (<div className='grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-3  max-w-6xl p-2 mx-auto space-y-0.5 space-x-0.5 min-h-[80vh]'>
            {posts.map((post)=>(<Product key={post.id} prop={post}/>))}
        </div>):
        <div className='flex justify-center items-center'><p>no data found</p></div>
      }
    </div>
  );
};

export default Home
