import React, { useEffect, useState } from "react";

const Hooks = () => {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(Response => Response.json())
            .then((data) => setProducts(data));
    }, []);

    return (
        <>
            <div className="">
                <ul className="mx-3 grid grid-cols-7 gap-4">{
                    products.map((product) => (
                            <li className="border border-gray-500 p-2"  key={product.id}>
                                <img src={product.image} alt={product.title}  className="h-24 mx-auto"/>
                                <span>{product.title}</span>
                                <span>{product.price}</span>
                            </li>
                    ))
                }
                </ul>
            </div>
        </>
    )
}

export default Hooks;