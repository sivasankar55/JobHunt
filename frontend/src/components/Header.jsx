
import React from 'react';

const Header = ({ onPostJobClick }) => {
    return (
        <header className="bg-white shadow-md sticky top-0 z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
                <div className="flex items-center">
                    {/* Logo Placeholder */}
                    <a href="#" className="text-2xl font-bold text-indigo-600">
                        JobHunt
                    </a>
                    {/* Navigation */}
                    <nav className="hidden md:ml-10 md:flex md:space-x-8">
                        <a href="#" className="text-gray-500 hover:text-indigo-600 transition duration-150">Home</a>
                        <a href="#" className="text-gray-500 hover:text-indigo-600 transition duration-150">Jobs</a>
                        <a href="#" className="text-gray-500 hover:text-indigo-600 transition duration-150">Contact</a>
                    </nav>
                </div>
                <button
                    onClick={onPostJobClick}
                    className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg shadow-md hover:bg-indigo-700 transition duration-300"
                >
                    Post a Job
                </button>
            </div>
        </header>
    );
};

export default Header;