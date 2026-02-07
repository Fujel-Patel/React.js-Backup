import React, { useEffect, useState } from 'react';

const FetchDataComponent = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://mocki.io/v1/69b94797-7d30-4788-b801-d77ce69edfd8');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        setData(result); // Store fetched data in state
      } catch (err) {
        setError(err.message);
      }
    };

    fetchData();
  }, []); // Empty dependency array to run the effect only once on component mount

  return (
    <div>
      <h1>Fetched Data</h1>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      <ul>
        {data.map((item) => (
          <li key={item.id}>
            <div className="font-bold cursor-pointer m-3 p-2 w-full max-w-xs bg-black border border-gray-700 hover:border-yellow-400 shadow-2xl shadow-yellow-900/40 rounded-lg overflow-hidden transition-all duration-300">
              <img className="w-full h-48 object-cover" src={item.image} alt="404 not found" />
              <div className="p-4"></div>
              <h2>{item.meal_name}</h2>
              <h2>{item.description}</h2>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FetchDataComponent;