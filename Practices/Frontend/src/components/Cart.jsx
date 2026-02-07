import React from "react";
import { useCart } from "../context/cartContext";


export const ProductList = () => {
    const { dispatch } = useCart();
    const products = [
        { id: 1, name: "iphone", price: 800},
        { id: 2, name: "laptop", price: 1200},
    ]
    return (
        <>
        <div>
            {
                products.map((p) => (
                    <div key={p.id} className="border p-2">
                        {p.name} -${p.price}
                        <button
                          className="ml-2 bg-green-500 text-white px-2"
                          onClick={() => dispatch({ type: "ADD_ITEM", payload: p})}
                        >   
                            Add 
                        </button>
                    </div>
                ))
            }
        </div>
        </>
    )
}

export const Cart = () => {
    const{ state, dispatch } = useCart();
    return (
        <>
        <div className="mt-4 border p-2">
            <h2>Cart</h2>
            {
                state.items.map((item) => (
                    <div key={item.id}>
                        {item.name} - ${item.price}
                        <button 
                        className="ml-2 bg-red-500 text-white px-2"
                        onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item})}
                        >
                            Remove
                        </button>
                    </div>
                ))
            }
            <h3>Total: ${state.total}</h3>
        </div>
        </>
    )
}