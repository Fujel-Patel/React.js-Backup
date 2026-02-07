import React from "react";

const List = () => {
   const products = [
    { id: 1, name: "Laptop", price: 60000, inStock: true },
    { id: 2, name: "Phone", price: 25000, inStock: false },
    { id: 3, name: "Headphones", price: 2000, inStock: true },
  ];
    return (
        <>
            <div>
                <h2 className="text-2xl font-bold mb-4">Products</h2>
                <ul className="flex flex-col gap-2">
                    {
                        products.map((product) => (
                            <li className="flex gap-2" key={product.id}>
                                    <span>{product.name}</span>
                                    <span>- Rupees{product.price}</span>
                                    <span className={`px-2 py-1 text-sm rounded-lg ${product.inStock? "bg-green-200 text-green-800": "bg-red-200 text-red-800"}`}>{product.inStock === false ? "Out of Stock": "Instock"}</span>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </>
    )
}


const UserList = () => {
    const users = [
        {name: "fujel",online: true},
        {name: "aakib",online: true},
        {name: "zaid",online: false},
    ]
    return (
        <>
        <div>
            <ul className="grid grid-cols-2 gap-3">
                {
                    users.map((user) => (
                        <li className="flex gap-2" key={user.id}>
                            <span>name: {user.name}</span>
                            <span className={`px-2 py-1 text-sm ${user.online? "bg-green-200 text-green-800": "bg-red-200 text-red-800"}`}>Status: {user.online ? "online" : "offline"}</span>
                        </li>
                    ))
                }
            </ul>
        </div>
        </>
    )
}
export {List, UserList}