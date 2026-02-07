import React from 'react';

export default function Card({ title = "Card Title", description = "Card description", image }) {
    return (
        <div className='card'>
            {image && <img className="card-img" width={150} src={image} alt={title} />}
            <h2 className="card-title">{title}</h2>
            <p className="card-desc">{description}</p>
        </div>
    );
}