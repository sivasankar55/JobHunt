
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Hero from './components/Hero';
import JobCard from './components/JobCard';
import JobFilter from './components/JobFilter';
import PostJobForm from './components/PostJobForm';
import Footer from './components/Footer';

// Backend API endpoint
const API_URL = 'http://localhost:5000/api/jobs';

function App() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentCategory, setCurrentCategory] = useState('All');
    const [isFormOpen, setIsFormOpen] = useState(false);
    // State for client-side search
    const [searchTerm, setSearchTerm] = useState(''); 

    // Function to fetch jobs with an optional category filter
    // Uses useCallback to prevent unnecessary re-creation
    const fetchJobs = useCallback(async (category = 'All') => {
        setLoading(true);
        try {
            // Include category as a query parameter for backend filtering
            const url = category === 'All' ? API_URL : `${API_URL}?category=${category}`;
            const response = await axios.get(url);
            setJobs(response.data);
        } catch (error) {
            console.error('Failed to fetch jobs:', error);
            setJobs([]);
        } finally {
            setLoading(false);
        }
    }, []);

    // Effect for initial load and when category changes
    useEffect(() => {
        // When category changes, reset the search term and fetch new data
        setSearchTerm(''); 
        fetchJobs(currentCategory);
    }, [currentCategory, fetchJobs]);

    // Handler for category filter buttons
    const handleFilterChange = (category) => {
        setCurrentCategory(category);
    };
    
    // Handler for the search button/form submission from Hero
    const handleSearch = (term) => {
        // Convert term to lowercase for case-insensitive search
        setSearchTerm(term.toLowerCase()); 
    };

    // Handler to refresh jobs after a new one is posted
    const handleJobPosted = () => {
        fetchJobs(currentCategory); // Re-fetch the current list
    };

    // Use useMemo to filter jobs based on the search term (Client-Side Search)
    const filteredJobs = useMemo(() => {
        // If there's no search term, return the full list of jobs fetched by category
        if (!searchTerm) {
            return jobs;
        }

        // Filter the jobs array by checking job title OR company name
        return jobs.filter(job => 
            job.title.toLowerCase().includes(searchTerm) || 
            job.company.toLowerCase().includes(searchTerm)
        );
    }, [jobs, searchTerm]); // Recalculate only when jobs or searchTerm changes


    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header: Pass handler to open the Post Job Form modal */}
            <Header onPostJobClick={() => setIsFormOpen(true)} />
            
            <main>
                {/* Hero: Pass handler to update the search term */}
                <Hero onSearch={handleSearch} />

                <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">
                        Latest Job Opportunities
                    </h2>

                    {/* Category Filtering */}
                    <JobFilter 
                        currentCategory={currentCategory} 
                        onFilterChange={handleFilterChange} 
                    />

                    {/* Job Listings */}
                    {loading ? (
                        <p className="text-center text-gray-500 text-lg">Loading job postings...</p>
                    ) : filteredJobs.length === 0 ? ( 
                        <p className="text-center text-gray-500 text-lg p-10 border border-gray-200 bg-white rounded-lg mx-auto max-w-2xl">
                            {searchTerm 
                                ? `No jobs found matching "${searchTerm}".` 
                                : `No jobs found in the '${currentCategory}' category.`}
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Display jobs from the filtered list */}
                            {filteredJobs.map(job => ( 
                                <JobCard key={job._id} job={job} />
                            ))}
                        </div>
                    )}
                </section>
            </main>

            {/* Post Job Form Modal */}
            {isFormOpen && (
                <PostJobForm 
                    onJobPosted={handleJobPosted} // Function to refresh the job list
                    onClose={() => setIsFormOpen(false)} // Function to close the modal
                />
            )}
            
            {/* Placeholder for the Footer component */}
             <Footer /> 
        </div>
    );
}

export default App;