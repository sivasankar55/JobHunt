
import React from 'react';

const JobCard = ({ job }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 p-6 border-t-4 border-indigo-500">
            <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold text-gray-800">{job.title}</h3>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full 
                    ${job.category === 'Development' ? 'bg-green-100 text-green-800' :
                      job.category === 'Design' ? 'bg-pink-100 text-pink-800' :
                      'bg-blue-100 text-blue-800'}`}>
                    {job.category}
                </span>
            </div>
            <p className="mt-1 text-sm text-gray-500">{job.company} - {job.location}</p>
            <p className="mt-4 text-gray-600 line-clamp-3">{job.description}</p>
            <div className="mt-6 flex justify-end">
                <a href="#" className="text-indigo-600 hover:text-indigo-800 font-medium text-sm">
                    View Details &rarr;
                </a>
            </div>
        </div>
    );
};

export default JobCard;