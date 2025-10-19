import React, { useState } from "react";
import { Brain, FileText, Loader2, Lightbulb, Stethoscope } from "lucide-react";
import axios from "axios";

const AiInsight = () => {
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState(null);
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleAnalyze = async () => {
    if (!file) {
      alert("Please select a report file first!");
      return;
    }

    setLoading(true);
    try {
      // Step 1: Upload report to backend
      const formData = new FormData();
      formData.append("reportFile", file);
      formData.append("userEmail", "user@example.com"); // Replace with actual logged-in user
      formData.append("reportTitle", file.name);

      await axios.post("http://localhost:3000/report/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Step 2: Send prompt to backend to get AI insight
      const prompt = `Analyze this medical report: ${file.name}`;
      const aiRes = await axios.post("http://localhost:3000/ai/analyze", {
        userEmail: "user@example.com",
        prompt,
      });

      // Save AI response in state
      setInsight(aiRes.data.data);
    } catch (error) {
      console.error(error);
      alert("Error analyzing report. Check server connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-800 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-700 flex justify-center items-center gap-3">
          <Brain className="text-blue-600" />
          AI Health Insights
        </h1>

        {/* Upload Section */}
        <div className="bg-white shadow-lg rounded-2xl p-6 mb-8 border border-gray-100">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FileText className="text-blue-500" />
            Upload or Select Report
          </h2>

          <input
            type="file"
            accept=".pdf,.jpg,.png"
            onChange={handleFileChange}
            className="border border-gray-300 p-3 rounded-lg w-full mb-4"
          />

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition w-full font-semibold"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="animate-spin" /> Analyzing with Gemini...
              </span>
            ) : (
              "Analyze Report"
            )}
          </button>
        </div>

        {/* AI Result Section */}
        {insight && (
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-blue-500">
              <h3 className="text-xl font-semibold mb-3 text-blue-700 flex items-center gap-2">
                <Lightbulb className="text-yellow-500" />
                AI Analysis
              </h3>
              <p className="text-gray-700 leading-relaxed">{insight.aiResponse}</p>
            </div>

            <p className="text-center text-gray-500 italic mt-6">
              ⚠️ Always consult your doctor before making any medical decisions.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiInsight;
