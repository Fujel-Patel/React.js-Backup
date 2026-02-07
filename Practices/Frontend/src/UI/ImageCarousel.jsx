import React, { useState } from "react";

const images = [
    "https://picsum.photos/id/1018/1000/600/",
    "https://picsum.photos/id/1015/1000/600/",
    "https://picsum.photos/id/1019/1000/600/",
];

function ImageCarousel() {
    const [current, setCurrent] = useState(0);

    const prevSlide = () => {
        setCurrent(current === 0 ? images.length - 1 : current - 1)
    }

    const nextSlide = () => {
        setCurrent(current === images.length - 1 ? 0 : current + 1)
    }
    return (
        <>
            <div className="relative w-full max-w-2xl mx-auto mt-10">
                <div className="overflow-hidden rounded-lg">
                    <img src={images[current]} alt="carousel"
                        className="w-full h-64 object-cover transition-all duration-700 ease-in-out"
                    />
                </div>

                {/* prev button */}
                <button
                    className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"  
                    onClick={prevSlide}
                >
                    ‹
                </button>

                {/* next button */}
                <button
                    className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70"
                    onClick={nextSlide}
                >
                    ›
                </button>

                {/* Dots indicatior */}
                <div className="flex justify-center mt-3 space-x-2">
                    {
                        images.map((_, index) => (
                            <button key={index}
                                onClick={() => setCurrent(index)}
                                className={`w-3 h-3 rounded-full ${current === index ? "bg-black" : "bg-gray-400"
                                    }`}>

                            </button>
                        ))
                    }
                </div>
            </div>
        </>
    )
}
export default ImageCarousel;