import React from "react";

const Card = ({title, image, description}) => {
    return(
        <>
        <div className="border border-gray-400">
            <img src={image} alt="404" />
            <h1>{title}</h1>
            <p>{description}</p>
        </div>
        </>
    )
}

export default Card;