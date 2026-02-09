import React, { useState } from 'react';
import ICON_LIST from '../Icons/Icons';
import { useNavigate } from 'react-router-dom';
const GetSearch = ({ isOpen, setIsOpen }) => {
  const [searchQuery, setSearchQuery] = useState('');
const navigate=useNavigate()
const filteredIcons = ICON_LIST.filter(icon =>
  icon.name.toLowerCase().includes(searchQuery.toLowerCase())
);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-32 z-50"
    >
      <div 
        className="w-full max-w-2xl bg-[#1c1c1c] rounded-lg shadow-2xl border border-gray-800 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="border-b border-gray-800">
          <div className="flex items-center gap-3 px-4 py-3">
            <svg 
              className="w-5 h-5 text-gray-500" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
              />
            </svg>
            <input
              type="text"
              placeholder="Type a command or search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-gray-300 placeholder-gray-600 outline-none text-sm font-mono"
              autoFocus
            />
          </div>
        </div>
        {/* Search Results */}
        <div className="max-h-60 overflow-y-auto">
          {searchQuery === '' ? (
            <div className="p-4 text-gray-500 text-sm">Type to search...</div>
          ) : (
            filteredIcons.length > 0 ? (
              filteredIcons.map((icon, index) => (
                <div
                  onClick={() => {navigate('/icons/' + icon.name.toLowerCase()); setIsOpen(false);}}
                  key={index}
                  className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 cursor-pointer"
                >
                  <icon.component size={20} />
                  <span className="text-gray-300 text-sm">{icon.name}</span>
                </div>
              ))
            ) : (
              <div className="p-4 text-gray-500 text-sm">No results found.</div>
            )
          )}
        </div>
       
      </div>
    </div>
  );
};

export default GetSearch;