import React, { useState, useEffect } from "react";
import { HeartPulse, Activity, Weight, Thermometer } from "lucide-react";
import axios from "axios";

const Vitals = () => {
  const userEmail = "user@example.com"; // Replace with logged-in user email
  const [vitals, setVitals] = useState({
    bp: "",
    sugar: "",
    weight: "",
    temperature: "",
  });

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch user's vitals history from backend
  useEffect(() => {
    const fetchVitals = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/vitals/user/${userEmail}`);
        setHistory(res.data);
      } catch (err) {
        console.error("Error fetching vitals:", err);
      }
    };
    fetchVitals();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setVitals({ ...vitals, [e.target.name]: e.target.value });
  };

  // Submit new vitals
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!vitals.bp && !vitals.sugar && !vitals.weight && !vitals.temperature) {
      alert("Please enter at least one vital sign");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:3000/vitals/add", {
        userEmail,
        bp: vitals.bp,
        sugar: vitals.sugar,
        weight: vitals.weight,
        temperature: vitals.temperature,
      });

      // Update history immediately
      setHistory([res.data.data, ...history]);
      setVitals({ bp: "", sugar: "", weight: "", temperature: "" });
    } catch (err) {
      console.error("Error adding vitals:", err);
      alert("Failed to add vitals. Check server connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-700">
          🩺 HealthMate Vitals Tracker
        </h1>

        {/* Vitals Input Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white shadow-lg rounded-2xl p-6"
        >
          <div className="flex items-center gap-3">
            <Activity className="text-blue-600" />
            <input
              type="text"
              name="bp"
              placeholder="Blood Pressure (e.g., 120/80)"
              value={vitals.bp}
              onChange={handleChange}
              className="border border-gray-300 p-2 rounded-md w-full focus:outline-blue-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <HeartPulse className="text-pink-600" />
            <input
              type="number"
              name="sugar"
              placeholder="Sugar (mg/dL)"
              value={vitals.sugar}
              onChange={handleChange}
              className="border border-gray-300 p-2 rounded-md w-full focus:outline-pink-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <Weight className="text-green-600" />
            <input
              type="number"
              name="weight"
              placeholder="Weight (kg)"
              value={vitals.weight}
              onChange={handleChange}
              className="border border-gray-300 p-2 rounded-md w-full focus:outline-green-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <Thermometer className="text-orange-600" />
            <input
              type="number"
              name="temperature"
              placeholder="Temperature (°C)"
              value={vitals.temperature}
              onChange={handleChange}
              className="border border-gray-300 p-2 rounded-md w-full focus:outline-orange-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`col-span-full py-2 rounded-lg font-semibold text-white ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Adding..." : "Add Vitals Record"}
          </button>
        </form>

        {/* History Section */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4 text-gray-700">
            📅 Your Vitals History
          </h2>

          {history.length === 0 ? (
            <p className="text-gray-500 italic text-center">
              No records yet. Add your first vital entry above 👆
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {history.map((entry, index) => (
                <div
                  key={entry._id || index}
                  className="bg-white rounded-xl p-4 shadow-md border-l-4 border-blue-500"
                >
                  <p className="text-sm text-gray-500 mb-2">{new Date(entry.date).toLocaleString()}</p>
                  <ul className="space-y-1">
                    {entry.bp && <li>🩸 BP: {entry.bp}</li>}
                    {entry.sugar && <li>🍬 Sugar: {entry.sugar} mg/dL</li>}
                    {entry.weight && <li>⚖️ Weight: {entry.weight} kg</li>}
                    {entry.temperature && <li>🌡️ Temp: {entry.temperature} °C</li>}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Vitals;
