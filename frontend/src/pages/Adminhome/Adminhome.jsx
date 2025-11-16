// AdminDashboard.js
import React from 'react';
import Dashboard from './Dashboard';
import Sidebar from './Sidebar';

const AdminDashboard = () => {
    return (
        <div className="flex h-screen flex-col lg:flex-row bg-gray-900 text-white">
            {/* Sidebar: hidden on small screens, visible on larger screens */}
            <div className="lg:w-64 w-full lg:block hidden">
                <Sidebar />
            </div>

            {/* Main content area: it will take the full width on small screens */}
            <div className="flex-1 p-4 overflow-auto">
                <Dashboard />
            </div>
        </div>
    );
};

export default AdminDashboard;
