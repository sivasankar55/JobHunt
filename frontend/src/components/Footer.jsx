import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white mt-auto py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                
                {/* Logo/Name */}
                <div className="mb-4">
                    <span className="text-xl font-bold text-indigo-400">JobBoard</span>
                </div>

                {/* Navigation and Contact Links (Simple) */}
                <div className="flex flex-wrap justify-center space-x-4 mb-4 text-sm">
                    <a href="#" className="text-gray-300 hover:text-indigo-400 transition duration-150">Home</a>
                    <a href="#" className="text-gray-300 hover:text-indigo-400 transition duration-150">Jobs</a>
                    <a href="#" className="text-gray-300 hover:text-indigo-400 transition duration-150">Contact Us</a>
                    <span className="text-gray-500 hidden sm:inline">|</span>
                    <span className="text-gray-400 mt-1 sm:mt-0">Email: info@jobboard.com</span>
                </div>

                {/* Social Media Icons (Simple) */}
                <div className="flex justify-center space-x-6 mb-6">
                    {/* LinkedIn Icon Placeholder */}
                    <a href="#" className="text-gray-400 hover:text-indigo-400 transition duration-150">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM5 9h4v12H5zM7 5.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"></path></svg>
                    </a>
                    {/* Twitter Icon Placeholder */}
                    <a href="#" className="text-gray-400 hover:text-indigo-400 transition duration-150">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 5.8a8.38 8.38 0 01-2.4.67 4.19 4.19 0 001.8-2.38 8.38 8.38 0 01-2.65 1c-2-.84-4.32-.73-6.24.28a.5.5 0 00-.09.09 4.19 4.19 0 00-1.28 5.6 11.88 11.88 0 01-8.62-4.37 4.19 4.19 0 001.3 5.57 4.2 4.2 0 01-1.9-.53v.05a4.19 4.19 0 003.37 4.1 4.2 4.2 0 01-1.9.07 4.19 4.19 0 003.92 2.91 8.39 8.39 0 01-5.23 1.8 11.89 11.89 0 006.45 1.86c7.75 0 11.96-6.42 11.96-12.04v-.55a8.55 8.55 0 002.04-2.12z"></path></svg>
                    </a>
                </div>

                {/* Copyright */}
                <p className="text-xs text-gray-500 mt-4 pt-4 border-t border-gray-700">
                    &copy; {new Date().getFullYear()} JobHunt Platform. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;