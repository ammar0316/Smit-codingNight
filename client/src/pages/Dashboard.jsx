

// import React from "react";

// import { HeartPulse, Activity, FileText, PlusCircle } from "lucide-react";
// import { Link } from "react-router-dom";

// const Dashboard = () => {
//   const vitals = [
//     { title: "Blood Pressure", value: "120/80 mmHg", icon: <HeartPulse size={22} />, color: "bg-red-100 text-red-600" },
//     { title: "Blood Sugar", value: "95 mg/dL", icon: <Activity size={22} />, color: "bg-blue-100 text-blue-600" },
//     { title: "Weight", value: "68 kg", icon: <FileText size={22} />, color: "bg-green-100 text-green-600" },
//   ];

//   const reports = [
//     { date: "Oct 10, 2025", title: "Complete Blood Count", status: "Analyzed" },
//     { date: "Oct 05, 2025", title: "Liver Function Test", status: "Pending" },
//     { date: "Sep 29, 2025", title: "Urine Test", status: "Analyzed" },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white border-r shadow-sm hidden md:flex flex-col justify-between">
//         <div>
//           <div className="text-2xl font-bold text-center py-6 text-emerald-600">
//             🩺 HealthMate
//           </div>
//           <nav className="px-4 space-y-2">
//             <Link to="/" className="block p-3 rounded-lg text-gray-700 hover:bg-emerald-100">
//               Dashboard
//             </Link>
//             <Link to="/upload-reports" className="block p-3 rounded-lg text-gray-700 hover:bg-emerald-100">
//               Upload Reports
//             </Link>
//             <Link to="/vitals" className="block p-3 rounded-lg text-gray-700 hover:bg-emerald-100">
//               My Vitals
//             </Link>
//             <Link to="/ai-insight" className="block p-3 rounded-lg text-gray-700 hover:bg-emerald-100">
//               AI Insights
//             </Link>
//           </nav>
//         </div>
//         <div className="text-center text-gray-500 text-sm py-4 border-t">© 2025 HealthMate</div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6">
//         {/* Top Navbar */}
//         <header className="flex justify-between items-center mb-8">
//           <h1 className="text-3xl font-bold text-gray-800">Welcome, Ammar 👋</h1>
//           <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg shadow hover:bg-emerald-700 transition">
//             <PlusCircle size={18} /> Add New Report
//           </button>
//         </header>

//         {/* Stats Section */}
//         <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
//           {vitals.map((v, i) => (
//             <div
//               key={i}
//               className="bg-white rounded-2xl p-5 shadow hover:shadow-lg transition transform hover:-translate-y-1"
//             >
//               <div className={`inline-flex p-3 rounded-full ${v.color} mb-3`}>{v.icon}</div>
//               <h2 className="text-gray-700 font-semibold">{v.title}</h2>
//               <p className="text-2xl font-bold mt-1">{v.value}</p>
//             </div>
//           ))}
//         </section>

//         {/* Reports Section */}
//         <section className="bg-white rounded-2xl p-6 shadow">
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-xl font-bold text-gray-800">Recent Reports</h2>
//             <a href="#" className="text-emerald-600 hover:underline text-sm">
//               View All
//             </a>
//           </div>

//           <table className="w-full border-t border-gray-200 text-gray-700">
//             <thead>
//               <tr className="text-left text-sm">
//                 <th className="py-2">Date</th>
//                 <th>Report Title</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {reports.map((r, i) => (
//                 <tr key={i} className="border-t hover:bg-gray-50">
//                   <td className="py-3">{r.date}</td>
//                   <td>{r.title}</td>
//                   <td>
//                     <span
//                       className={`px-3 py-1 rounded-full text-xs ${
//                         r.status === "Analyzed"
//                           ? "bg-green-100 text-green-700"
//                           : "bg-yellow-100 text-yellow-700"
//                       }`}
//                     >
//                       {r.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </section>
//       </main>
//     </div>
//   );
// };

// export default Dashboard;
///

import React, { useEffect, useState } from "react";
import { HeartPulse, Activity, FileText, Thermometer, PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
  const [userName, setUserName] = useState("User");
  const [vitals, setVitals] = useState({});
  const [reports, setReports] = useState([]);
  const [isAddingVitals, setIsAddingVitals] = useState(false); // State to control form visibility
  const [newVitals, setNewVitals] = useState({
    bp: "",
    sugar: "",
    weight: "",
    temperature: "",
  });

  const userEmail = "ammar@example.com"; // Replace dynamically with logged-in user

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch latest vitals
        const vitalsRes = await axios.get(`http://localhost:3000/vitals/user/${userEmail}`);
        if (vitalsRes.data && vitalsRes.data.length > 0) {
          setVitals(vitalsRes.data[0]); // Get the latest vitals record
        }

        // Fetch uploaded reports
        const reportsRes = await axios.get(`http://localhost:3000/report/all`);
        // Filter reports of current user
        const userReports = reportsRes.data.filter((r) => r.uploadedBy === userEmail);
        setReports(userReports);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };

    fetchDashboardData();
  }, [userEmail]);

  const handleAddVitals = async () => {
    try {
      const res = await axios.post("http://localhost:3000/vitals/add", {
        userEmail,
        bp: newVitals.bp,
        sugar: newVitals.sugar,
        weight: newVitals.weight,
        temperature: newVitals.temperature,
      });
      // Update vitals state with the new data
      setVitals(res.data);
      // Reset form and hide it
      setNewVitals({ bp: "", sugar: "", weight: "", temperature: "" });
      setIsAddingVitals(false);
    } catch (err) {
      console.error("Error adding vitals:", err);
    }
  };

  const vitalsDisplay = [
    { title: "Blood Pressure", value: vitals.bp || "-", icon: <HeartPulse size={22} />, color: "bg-red-100 text-red-600" },
    { title: "Blood Sugar", value: vitals.sugar ? `${vitals.sugar} mg/dL` : "-", icon: <Activity size={22} />, color: "bg-blue-100 text-blue-600" },
    { title: "Weight", value: vitals.weight ? `${vitals.weight} kg` : "-", icon: <FileText size={22} />, color: "bg-green-100 text-green-600" },
    { title: "Temperature", value: vitals.temperature ? `${vitals.temperature} °C` : "-", icon: <Thermometer size={22} />, color: "bg-yellow-100 text-yellow-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r shadow-sm hidden md:flex flex-col justify-between">
        <div>
          <div className="text-2xl font-bold text-center py-6 text-emerald-600">🩺 HealthMate</div>
          <nav className="px-4 space-y-2">
            <Link to="/" className="block p-3 rounded-lg text-gray-700 hover:bg-emerald-100">Dashboard</Link>
            <Link to="/upload-reports" className="block p-3 rounded-lg text-gray-700 hover:bg-emerald-100">Upload Reports</Link>
            <Link to="/vitals" className="block p-3 rounded-lg text-gray-700 hover:bg-emerald-100">My Vitals</Link>
            <Link to="/ai-insight" className="block p-3 rounded-lg text-gray-700 hover:bg-emerald-100">AI Insights</Link>
          </nav>
        </div>
        <div className="text-center text-gray-500 text-sm py-4 border-t">© 2025 HealthMate</div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Welcome, {userName} 👋</h1>
          <button
            onClick={() => setIsAddingVitals(!isAddingVitals)}
            className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg shadow hover:bg-emerald-700 transition"
          >
            <PlusCircle size={18} /> {isAddingVitals ? "Cancel" : "Add New Vitals"}
          </button>
        </header>

        {/* Vitals Input Form */}
        {isAddingVitals && (
          <section className="bg-white rounded-2xl p-6 shadow mb-10">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Add New Vitals</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Blood Pressure (e.g., 120/80)"
                value={newVitals.bp}
                onChange={(e) => setNewVitals({ ...newVitals, bp: e.target.value })}
                className="p-2 border rounded-lg"
              />
              <input
                type="number"
                placeholder="Blood Sugar (mg/dL)"
                value={newVitals.sugar}
                onChange={(e) => setNewVitals({ ...newVitals, sugar: e.target.value })}
                className="p-2 border rounded-lg"
              />
              <input
                type="number"
                placeholder="Weight (kg)"
                value={newVitals.weight}
                onChange={(e) => setNewVitals({ ...newVitals, weight: e.target.value })}
                className="p-2 border rounded-lg"
              />
              <input
                type="number"
                placeholder="Temperature (°C)"
                value={newVitals.temperature}
                onChange={(e) => setNewVitals({ ...newVitals, temperature: e.target.value })}
                className="p-2 border rounded-lg"
              />
            </div>
            <button
              onClick={handleAddVitals}
              className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded-lg shadow hover:bg-emerald-700 transition"
            >
              Submit Vitals
            </button>
          </section>
        )}

        {/* Vitals Section */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {vitalsDisplay.map((v, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow hover:shadow-lg transition transform hover:-translate-y-1">
              <div className={`inline-flex p-3 rounded-full ${v.color} mb-3`}>{v.icon}</div>
              <h2 className="text-gray-700 font-semibold">{v.title}</h2>
              <p className="text-2xl font-bold mt-1">{v.value}</p>
            </div>
          ))}
        </section>

        {/* Reports Section */}
        <section className="bg-white rounded-2xl p-6 shadow">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Recent Reports</h2>
            <a href="#" className="text-emerald-600 hover:underline text-sm">View All</a>
          </div>

          <table className="w-full border-t border-gray-200 text-gray-700">
            <thead>
              <tr className="text-left text-sm">
                <th className="py-2">Date</th>
                <th>Report Title</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r, i) => (
                <tr key={i} className="border-t hover:bg-gray-50">
                  <td className="py-3">{new Date(r.createdAt).toLocaleDateString()}</td>
                  <td>{r.fileName}</td>
                  <td>
                    <span className={`px-3 py-1 rounded-full text-xs ${r.status === "Analyzed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {r.status || "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;