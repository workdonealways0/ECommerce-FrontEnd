import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/slices/CartSlice";
import { toast } from "react-hot-toast";
const Product = ({ prop }) => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const addToCart = () => {
    dispatch(add(prop));
    toast.success("Item Added to Cart");
  };
  const removeFromCart = () => {
    dispatch(remove(prop.id));
    toast.success("Item Removed");
  };
  return (
    <div className="flex flex-col justify-between items-center hover:scale-110 transition-all  duration-150 ease-in hover:shadow-[0_20px_50px_#1a202c] gap-3 p-4 mt-10 ml-5 border border-gray-500 rounded-xl">
      <div>
        <p className="text-gray-700 font-semibold text-lg text-left truncate w-40 mt-1 ">
          {prop.title}
        </p>
      </div>

      <div>
        <p className=" w-40 text-gray-400 font-normal text-[10px] text-left">
          {prop.description.split(" ").slice(0, 10).join(" ") + "..."}
        </p>
      </div>

      <div className="h-[180px]">
        <img src={prop.image} className="w-full h-full" alt="" />
      </div>
      <div className="flex items-center justify-between w-full mt-5 gap-12">
        <div>
          <p className="text-green-600 font-semibold ">${prop.price}</p>
        </div>
        {cart.some((p) => p.id == prop.id) ? (
          <button className="text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[12px] p-1 uppercase px-3 hover:bg-gray-700 hover:text-white transition duration-75" onClick={removeFromCart}>Reomve Item</button>
        ) : (
          <button className="text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[12px] p-1 uppercase px-3 hover:bg-gray-700 hover:text-white transition duration-75" onClick={addToCart}>Add to Cart</button>
        )}
      </div>
    </div>
  );
};

export default Product;
