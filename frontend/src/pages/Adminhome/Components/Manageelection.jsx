import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import VoteCountResult from "./VoteCountResult";

const ManageElection = () => {
    const [showResults, setShowResults] = useState(false);
    const [toshowResult, setToShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchToShowResult = async () => {
            try {
                setLoading(true);
                const res = await axios.get("http://localhost:3000/user/admin/toshowresult", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                console.log("API Response:", res.data.toshowResult);
                setToShowResult(res.data.toshowResult == true);
            } catch (error) {
                console.error("Error fetching toShowResult:", error.response?.data || error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchToShowResult();
    }, [token]);

    const handleToggleToShowResult = async () => {
        const newValue = !toshowResult;
        try {
            setLoading(true);
            const res = await axios.put(
                "http://localhost:3000/user/admin/toshowresult",
                { toshowResult: newValue },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setToShowResult(res.data.toShowResult);
            window.location.reload();
            if (!newValue) setShowResults(false);
        } catch (error) {
            console.error("Error updating toShowResult:", error.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleShowResults = () => setShowResults(true);

    return (
        <div className="p-4 min-h-screen flex flex-col justify-between bg-gray-900 text-white">
            <div>
                <h1 className="text-2xl font-bold mb-4">Election Results Management</h1>
                <Link to="/admin_dashboard">
                    <button className="mt-8 mb-4 p-3 text-white font-medium rounded bg-blue-500 hover:bg-blue-600">
                        Back to Home
                    </button>
                </Link>

                <div className="flex items-center space-x-4">
                    <button
                        onClick={handleShowResults}
                        className={`p-3 text-white font-medium rounded ${toshowResult
                            ? "bg-blue-500 hover:bg-blue-600"
                            : "bg-gray-400 cursor-not-allowed"
                            }`}
                        disabled={!toshowResult || loading}
                    >
                        {loading ? "Loading..." : "Show Results"}
                    </button>
                    <button
                        onClick={handleToggleToShowResult}
                        className={`p-3 text-white font-medium rounded ${toshowResult
                            ? "bg-red-500 hover:bg-red-600"
                            : "bg-green-500 hover:bg-green-600"
                            }`}
                        disabled={loading}
                    >
                        {loading
                            ? "Processing..."
                            : toshowResult
                                ? "Hide User Results"
                                : "Allow User Results"}
                    </button>
                </div>

                {showResults && toshowResult && (
                    <div className="mt-6">
                        <h2 className="text-xl font-semibold mb-3">Election Results</h2>
                        <VoteCountResult />
                    </div>
                )}
            </div>
                
        </div>
    );
};

export default ManageElection;
