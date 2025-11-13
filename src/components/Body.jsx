import React, { useEffect, useState } from 'react';
import MemeCard from './MemeCard';
import axios from 'axios';

function Body() {
  const [allMemes, setAllMemes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    async function fetchMemes() {
      try {
        const resp = await axios.get('https://api.imgflip.com/get_memes');
        const memes = resp.data?.data?.memes || [];
        setAllMemes(memes);
      } catch (error) {
        console.error('Error fetching memes:', error);
      }
    }

    fetchMemes();
  }, []);

  const filteredMemes = allMemes.filter(meme =>
    meme.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="text-center py-8 bg-white shadow-md sticky top-0 z-10">
        <h1 className="text-4xl font-extrabold text-blue-700 tracking-wide drop-shadow-sm">
          Meme Template Viewer
        </h1>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-6 bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto">
          <input
            type="text"
            placeholder="Search Memes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="
              w-full px-6 py-3 text-lg rounded-xl border border-gray-300 
              shadow focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
              outline-none transition-all duration-300
            "
          />
        </div>
      </div>

      {/* Meme Cards */}
      <div className="px-4 py-10 max-w-6xl mx-auto">
        {filteredMemes.length === 0 ? (
          <p className="text-center text-xl text-gray-500 mt-10">
            No memes found 😕
          </p>
        ) : (
          <div className="
            grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
            gap-8 place-items-center
          ">
            {filteredMemes.map(meme => (
              <MemeCard key={meme.id} meme={meme} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default Body;
