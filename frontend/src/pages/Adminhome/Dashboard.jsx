import React from "react";

const Dashboard = () => {
  return (
    <div className="text-slate-300 mx-auto w-full px-4 py-2 sm:py-10 sm:rounded-md sm:border sm:shadow-lg max-w-screen-lg bg-gray-800">
      {/* Overview Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-4">
        <h1 className="col-span-1 sm:col-span-2 text-xl font-semibold border-b border-gray-700 pb-3">
          Voting Application Dashboard
        </h1>

        {/* Overview Cards */}
        <div className="bg-gradient-to-t from-indigo-600 to-blue-600 px-6 py-4 rounded-xl text-white shadow-md">
          <p>Total Registered Voters</p>
          <p className="text-2xl font-bold">12,345</p>
        </div>
        <div className="bg-gradient-to-t from-green-600 to-teal-600 px-6 py-4 rounded-xl text-white shadow-md">
          <p>Total Votes Cast</p>
          <p className="text-2xl font-bold">8,765</p>
        </div>

        {/* Graphical Data Section */}
        <div className="bg-gray-700 col-span-1 sm:col-span-1 rounded-lg shadow-md p-4">
          <p className="text-lg font-medium mb-3">Vote Distribution</p>
          <div className="h-48 bg-gray-600 rounded-md flex items-center justify-center">
            <span className="text-gray-400">Pie Chart Placeholder</span>
          </div>
        </div>
        <div className="bg-gray-700 col-span-1 sm:col-span-1 rounded-lg shadow-md p-4">
          <p className="text-lg font-medium mb-3">Voter Turnout</p>
          <div className="h-48 bg-gray-600 rounded-md flex items-center justify-center">
            <span className="text-gray-400">Bar Chart Placeholder</span>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="col-span-1 sm:col-span-2 grid grid-cols-2 gap-4">
          <div className="bg-indigo-800 px-4 py-2 rounded-lg text-center shadow">
            <p>Votes Cast Today</p>
            <p className="text-xl font-bold">456</p>
          </div>
          <div className="bg-teal-800 px-4 py-2 rounded-lg text-center shadow">
            <p>Total Candidates</p>
            <p className="text-xl font-bold">50</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
