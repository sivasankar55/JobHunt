
import React, { useState } from 'react';

// Accept a prop `onSearch` from the parent component
const Hero = ({ onSearch }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Pass the search term up to the parent App component
        onSearch(searchTerm);
    };

    return (
        <section className="bg-indigo-50 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                    Find Your Dream Job.
                </h1>
                <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                    Search thousands of opportunities in your field of expertise.
                </p>
                <div className="mt-8 max-w-lg mx-auto">
                    {/* Search Form with Button */}
                    <form onSubmit={handleSubmit} className="flex shadow-xl rounded-lg overflow-hidden">
                        <input
                            type="search"
                            placeholder="Search by job title or company..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            // Input takes most of the width
                            className="w-full px-5 py-3 border-0 focus:ring-indigo-500 focus:border-indigo-500 transition duration-300"
                        />
                        <button
                            type="submit"
                            className="px-6 py-3 bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition duration-300 flex items-center justify-center whitespace-nowrap"
                        >
                            {/* Search Icon */}
                            <svg className="w-5 h-5 md:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                            </svg>
                            <span className="hidden md:inline">Search</span>
                        </button>
                    </form>
                    {/* Optional: Clear button for the search term */}
                    {searchTerm && (
                        <button 
                            onClick={() => { setSearchTerm(''); onSearch(''); }}
                            className="mt-2 text-sm text-indigo-500 hover:text-indigo-700 transition"
                        >
                            Clear Search
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Hero;