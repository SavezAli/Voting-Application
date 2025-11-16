import React, { useState, useEffect } from 'react';
import axios from 'axios';

function VoteCountResult() {
    const [candidates, setCandidates] = useState([]); // State for storing candidate data
    const [loading, setLoading] = useState(true); // State for loading status
    const [error, setError] = useState(null); // State for error handling
    const [cities, setCities] = useState([]); // List of cities
    const [zones, setZones] = useState([]); // List of zones
    const [selectedCity, setSelectedCity] = useState(''); // Selected city
    const [selectedZone, setSelectedZone] = useState(''); // Selected zone

    // Fetch candidates and cities from API when the component mounts
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [candidateResponse, cityResponse] = await Promise.all([
                    axios.get('http://localhost:3000/candidate'), // Fetch candidates
                    axios.get('http://localhost:3000/location/cities') // Fetch cities
                ]);

                setCandidates(candidateResponse.data);
                setCities(cityResponse.data);
            } catch (err) {
                console.error("Error fetching data:", err);
                setError('Failed to load data');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Fetch zones based on selected city
    const handleCityChange = async (e) => {
        const city = e.target.value; // Get selected city
        setSelectedCity(city); // Update selectedCity state
    
        if (city) {
            try {
                const response = await axios.get(`http://localhost:3000/location/zones/${city}`); // Fetch zones for the selected city
                setZones(response.data); // Update zones state
            } catch (error) {
                console.error('Error fetching zones:', error);
            }
        } else {
            setZones([]); // Clear zones if no city is selected
        }
    };
    


    // Show loading indicator while data is being fetched
    if (loading) {
        return <div className="text-center py-6">Loading...</div>;
    }

    // Show error message if there's an error fetching data
    if (error) {
        return <div className="text-center text-red-500">{error}</div>;
    }

    // Filter candidates based on selected city and zone
    const filteredCandidates = candidates.filter(candidate => {
        const matchesCity = !selectedCity || candidate.city === selectedCity;
        const matchesZone = !selectedZone || candidate.zone === selectedZone;
        return matchesCity && matchesZone;
    });

    return (
        <div className="flex flex-col items-center min-h-screen bg-gray-700 py-6 pb-20">
            <h2 className="text-3xl font-bold mb-6 text-center">Election Results</h2>

            {/* Filters for City and Zone */}
            <div className="flex space-x-4 mb-6">
                {/* City Filter */}
                <select
                    value={selectedCity}
                    onChange={handleCityChange}
                    className="p-2 border rounded bg-black text-white"
                >
                    <option value="">Select City</option>
                    {cities.map(city => (
                        <option key={city.id} value={city}>
                            {city}
                        </option>
                    ))}
                </select>

                {/* Zone Filter */}
                <select
                    value={selectedZone}
                    onChange={(e) => setSelectedZone(e.target.value)}
                    className="p-2 border rounded bg-black text-white"
                    disabled={!selectedCity} // Disable if no city is selected
                >
                    <option value="">Select Zone</option>
                    {zones.map(zone => (
                        <option key={zone.id} value={zone.name}>
                            {zone.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Candidate Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl px-4">
                {filteredCandidates.length > 0 ? (
                    filteredCandidates.map(candidate => (
                        <div key={candidate._id} className="bg-white border rounded-lg shadow-md overflow-hidden">
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2">{candidate.name}</h3>
                                <p className="text-gray-700"><strong>Party:</strong> {candidate.party}</p>
                                <p className="text-gray-700"><strong>Age:</strong> {candidate.age}</p>
                                <p className="text-gray-700"><strong>Vote Count:</strong> {candidate.voteCount}</p>
                                <p className="text-gray-700"><strong>City:</strong> {candidate.city}</p>
                                <p className="text-gray-700"><strong>Zone:</strong> {candidate.zone}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center text-gray-500 col-span-full">
                        No candidates found for the selected filters.
                    </div>
                )}
            </div>
        </div>
    );
}

export default VoteCountResult;
