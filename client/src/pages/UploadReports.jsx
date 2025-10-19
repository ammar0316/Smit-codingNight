import React, { useState, useEffect } from "react";
import { Upload, FileText, X } from "lucide-react";

const UploadReports = () => {
  const [files, setFiles] = useState([]);
  const [uploadedReports, setUploadedReports] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch previously uploaded reports from backend
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await fetch("http://localhost:3000/report/all");
        const data = await res.json();
        setUploadedReports(data);
      } catch (err) {
        console.error("Error fetching reports:", err);
      }
    };
    fetchReports();
  }, []);

  // ✅ Select file
  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  // ✅ Remove selected file
  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  // ✅ Upload file to backend
  const handleUpload = async (e) => {
    e.preventDefault();
    if (files.length === 0) return alert("Please select a file!");

    const formData = new FormData();
    formData.append("userEmail", "ammar@example.com"); // Replace with real email
    formData.append("reportFile", files[0]); // Upload one file at a time

    try {
      setLoading(true);
      const res = await fetch("http://localhost:3000/report/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        alert("File uploaded successfully!");
        setFiles([]);
        setUploadedReports((prev) => [data.file, ...prev]);
      } else {
        alert(data.message || "Error uploading file");
      }
    } catch (err) {
      console.error(err);
      alert("Error uploading file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center gap-3 mb-6">
          <Upload className="text-blue-600 w-8 h-8" />
          <h1 className="text-2xl font-bold text-gray-800">Upload Reports</h1>
        </div>

        {/* Upload Form */}
        <form
          onSubmit={handleUpload}
          className="border-2 border-dashed border-blue-400 rounded-xl p-6 text-center hover:bg-blue-50 transition"
        >
          <input
            type="file"
            onChange={handleFileChange}
            className="hidden"
            id="fileInput"
            accept=".pdf,.docx,.jpg,.png"
          />
          <label
            htmlFor="fileInput"
            className="cursor-pointer flex flex-col items-center justify-center text-gray-600"
          >
            <FileText className="w-10 h-10 mb-3 text-blue-500" />
            <p className="text-lg font-medium">Click to choose a report</p>
            <p className="text-sm text-gray-500">PDF, DOCX, or image files</p>
          </label>

          {/* Selected Files List */}
          {files.length > 0 && (
            <div className="mt-6 text-left">
              <h2 className="text-lg font-semibold mb-2 text-gray-700">
                Selected Files:
              </h2>
              <ul className="space-y-2">
                {files.map((file, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center bg-slate-100 px-4 py-2 rounded-lg shadow-sm"
                  >
                    <span className="flex items-center gap-2 text-gray-700">
                      <FileText className="w-4 h-4 text-blue-500" />
                      {file.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X size={18} />
                    </button>
                  </li>
                ))}
              </ul>

              <button
                type="submit"
                disabled={loading}
                className={`mt-6 px-6 py-2 rounded-xl shadow-md font-semibold text-white ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {loading ? "Uploading..." : "Upload Now"}
              </button>
            </div>
          )}
        </form>

        {/* Uploaded Reports */}
        {uploadedReports.length > 0 && (
          <div className="mt-10">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Previously Uploaded Reports
            </h2>
            <ul className="space-y-3">
              {uploadedReports.map((report) => (
                <li
                  key={report._id}
                  className="flex justify-between items-center bg-slate-100 p-3 rounded-lg shadow-sm"
                >
                  <a
                    href={`http://localhost:3000${report.fileUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline flex items-center gap-2"
                  >
                    <FileText className="w-4 h-4" />
                    {report.fileName}
                  </a>
                  <span className="text-gray-500 text-sm">
                    {new Date(report.uploadDate).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadReports;
