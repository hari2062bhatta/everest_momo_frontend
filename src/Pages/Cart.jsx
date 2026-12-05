import { useContext,useState } from "react";
import { cartContext } from "../context/CartProvider";
import { useNavigate } from "react-router-dom";

import Api from "../config/Api";

const BASE_URL = "http://localhost:5000";

const Cart = () => {
const[transcation_id,setTranscation_id]=useState()

  const navigate = useNavigate();
  const { cart, incrementCart, decrementCart, removeCart } =
    useContext(cartContext);

  console.log(cart)

  const totalAmount = cart.reduce((total, item) => {
    return total + item.product.p_price * item.qty;
  }, 0);
  const totalQty = cart.reduce((total, item) => {
    return total + item.qty;
  }, 0);

  const deliveryFee = 10;
  const grandTotal = totalAmount + deliveryFee;

  const filterItem = cart.map((item) => {
    return {...item.product,qty:item.qty};
  });

  console.log(filterItem);

  const createOrder = async () => {
    console.log("hari")
    const response = await Api.post("/api/order/create", {
      cart:filterItem,
      totalQty,
      totalAmount,
    });
    if(response.data.success){
      navigate('/payment',{state:{grandTotal, transcation_id:response.data.data._id}})
    }
    else{
      console.log("error in thi point")
    }
    setTranscation_id(response.data.data._id) 
       if(transcation_id){
           navigate('/payment',{state:{grandTotal,transcation_id}})
       }

  };
  
 return (
  <div className="min-h-screen bg-gray-50 p-3 sm:p-4">
    <div className="mx-auto max-w-5xl">
      <h1 className="mb-4 text-xl font-bold">Shopping Cart</h1>

      {cart?.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* Cart Products */}
          <div className="space-y-2 md:col-span-2">
            <div className="rounded-lg bg-white px-4 py-3 shadow-sm">
              <h2 className="font-semibold">Products</h2>
            </div>

            {cart.map((item) => {
              return (
                <div
                  key={item._id}
                  className="flex flex-col gap-3 rounded-lg bg-white p-3 shadow-sm sm:flex-row sm:items-center"
                >
                  {/* Image + Product Details */}
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <img
                      onClick={()=>navigate(`/productdetails/${item.product._id}`)}
                      className="h-16 w-16 shrink-0 cursor-pointer rounded-md object-cover"
                      src={`${BASE_URL}/uploads/${item.product.p_img}`}
                      alt={item.product.p_name}
                    />

                    <div className="min-w-0 flex-1">
                      <h2 className="truncate text-sm font-semibold">
                        {item.product.p_name}
                      </h2>

                      <p className="text-xs text-gray-500">
                        {item.product.p_category}
                      </p>

                      <p className="mt-1 text-sm font-semibold text-orange-600">
                        Rs. {item.product.p_price}
                      </p>
                    </div>
                  </div>

                  {/* Quantity Controls + Remove */}
                  <div className="flex shrink-0 items-center justify-between gap-3 border-t pt-3 sm:justify-start sm:border-t-0 sm:pt-0">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => decrementCart(item._id)}
                        className="flex h-7 w-7 items-center justify-center rounded border text-sm hover:bg-gray-100"
                      >
                        -
                      </button>

                      <span className="min-w-6 text-center text-sm">
                        {item.qty}
                      </span>

                      <button
                        onClick={() => incrementCart(item._id)}
                        className="flex h-7 w-7 items-center justify-center rounded border text-sm hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      {/* <p className="text-sm font-semibold">
                        Rs. {item.product.p_price * item.qty}
                      </p> */}

                      <button
                        onClick={() => removeCart(item._id)}
                        className="text-xs text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Small Order Summary */}
          <div className="h-fit rounded-lg bg-white p-4 shadow-sm md:sticky md:top-5">
            <h2 className="border-b pb-3 text-base font-semibold">
              Order Summary
            </h2>

            <div className="mt-3 flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span>Rs. {totalAmount}</span>
            </div>

            <div className="mt-2 flex justify-between text-sm">
              <span className="text-gray-600">Delivery Fee</span>
              <span>
                {deliveryFee === 0 ? "Free" : `Rs. ${deliveryFee}`}
              </span>
            </div>

            <div className="mt-4 flex justify-between border-t pt-3">
              <span className="font-semibold">Total</span>
              <span className="font-bold text-orange-600">
                Rs. {grandTotal}
              </span>
            </div>

            <button
              onClick={() => {
                createOrder();
              }}
              className="mt-4 w-full rounded-md bg-orange-500 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-lg bg-white py-10 text-center shadow-sm sm:py-12">
          <p className="text-sm text-gray-500">No Product available</p>
        </div>
      )}
    </div>
  </div>
);
};

export default Cart;