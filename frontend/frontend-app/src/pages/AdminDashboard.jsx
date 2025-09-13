import { Router } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import StatsCard from "../components/StatsCard";


export default function AdminDashboard() {
  const stats = [
    { title: "Total Users", value: 120 },
    { title: "Total Stores", value: 35 },
    { title: "Total Ratings", value: 450 },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 p-6 flex-1 min-h-screen bg-gradient-to-br from-purple-900 to-black text-white">
        <h1 className="text-4xl font-bold mb-6">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((s, i) => <StatsCard key={i} {...s} />)}
        </div>
      </div>
    </div>
  );
}



