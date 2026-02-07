import React, { useEffect, useState } from "react";

const Search = () => {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(Response => Response.json())
            .then((data) => setProducts(data));
    }, []);

    // search
    const filtered = search? products.filter((product) => (
        product.title.toLowerCase().includes(search.toLowerCase())
    )) : products;

    return (
        <>
            <div className="p-6">
                <input
                    type="text"
                    className="border p-2 mb-4 w-full"
                    placeholder="Find Your Products"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <ul className="mx-3 grid grid-cols-7 gap-4">
                    {
                        filtered.map((product) => (
                            <li className="border border-gray-500 p-2" key={product.id}>
                                <span>{product.title}</span>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </>
    )
}

export default Search;