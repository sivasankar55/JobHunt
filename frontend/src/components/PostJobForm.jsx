
import React, { useState } from 'react';
import axios from 'axios';

const categories = ['Development', 'Design', 'Marketing', 'Other'];
const API_URL = 'http://localhost:5000/api/jobs'; 

const PostJobForm = ({ onJobPosted, onClose }) => {
    const [formData, setFormData] = useState({
        title: '', company: '', category: 'Development', location: '', description: ''
    });
    const [status, setStatus] = useState(null); // 'success' or 'error'

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        try {
            await axios.post(API_URL, formData);
            setStatus('success');
            onJobPosted(); // Refresh job list in parent component
            setTimeout(onClose, 1500); // Close form after a brief delay
        } catch (error) {
            console.error('Job submission failed:', error);
            setStatus('error');
        }
    };

    return (
        
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl p-6">
                <h2 className="text-2xl font-bold mb-6 text-indigo-600">Post a New Job</h2>
                
                <form onSubmit={handleSubmit}>
                    {/* ... (Input fields for title, company, location)  */}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <label className="block">
                            <span className="text-gray-700">Job Title</span>
                            <input type="text" name="title" required value={formData.title} onChange={handleChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" />
                        </label>
                         <label className="block">
                            <span className="text-gray-700">Company Name</span>
                            <input type="text" name="company" required value={formData.company} onChange={handleChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" />
                        </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <label className="block">
                            <span className="text-gray-700">Category</span>
                            <select name="category" value={formData.category} onChange={handleChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2">
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </label>
                        <label className="block">
                            <span className="text-gray-700">Location</span>
                            <input type="text" name="location" required value={formData.location} onChange={handleChange}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" />
                        </label>
                    </div>

                    <label className="block mb-6">
                        <span className="text-gray-700">Description</span>
                        <textarea name="description" rows="4" required value={formData.description} onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"></textarea>
                    </label>

                    {status === 'success' && <p className="text-green-600 font-bold mb-4">Job successfully posted!</p>}
                    {status === 'error' && <p className="text-red-600 font-bold mb-4">Submission failed. Try again.</p>}

                    <div className="flex justify-end space-x-3">
                        <button type="button" onClick={onClose}
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
                            Cancel
                        </button>
                        <button type="submit" disabled={status === 'submitting'}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400">
                            {status === 'submitting' ? 'Posting...' : 'Submit Job'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PostJobForm;