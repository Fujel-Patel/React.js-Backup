import React, { useEffect, useState }  from "react";

function InfiniteScroll () {
    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const fetchProducts = async () => {
        setLoading(true);
        const res = await fetch(`https://fakestoreapi.com/products?limit=6&page=${page}`);
        const data = await res.json();
        console.log(data);
        setProducts((prev) => [...prev, ...data]);
        setLoading(false);
    }   

    useEffect(() => {
        fetchProducts()
    },[page]);

    useEffect(() => {
        const handleScroll = () => {
            if(window.innerHeight + window.scrollY >= document.body.offsetHeight - 200 && !loading){
                setPage((prev) => prev+1) //load next page
            }
        }

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll); //cleaner function 
    }, [loading]);

    return (
        <>
        <div className="">
            <h1 className="text-2xl font-bold mb-4">Infinite Scroll Example</h1>
            <div className="grid grid-cols-3 gap-4">
                {
                    products.map((product) => (
                        <div key={product.id} className="border p-4 bg-white rounded shadow">
                            <img src={product.image} alt={product.title} className="h-32 mx-auto" />
                            <h3 className="mt-2 font-semibold text-sm">{product.title}</h3>
                            <p className="text-gray-700">{product.price}</p>
                        </div>
                    ))
                }
            </div>

            {/* loading spinner */}
            {loading && (
                <div className="text-center mt-4">
                    <span className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600 inline-block"></span>
                </div>
            )}
        </div>
        </>
    )
}

export default InfiniteScroll;