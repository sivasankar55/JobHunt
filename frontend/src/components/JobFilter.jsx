
import React from 'react';

const categories = ['All', 'Development', 'Design', 'Marketing', 'Other'];

const JobFilter = ({ currentCategory, onFilterChange }) => {
    return (
        <div className="mb-8 flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onFilterChange(category)}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition duration-300
                        ${currentCategory === category
                            ? 'bg-indigo-600 text-white shadow-md'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};

export default JobFilter;