import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  FileText,
  AlertCircle,
  Copy,
  Download,
  Check,
  FileJson,
  FileSpreadsheet,
  FileCode,
  ChevronDown,
} from "lucide-react";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { results, serviceName, department, validationResults } =
    location.state || {};
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [downloadMenuOpen, setDownloadMenuOpen] = useState({});

  console.log("validationResults :", validationResults);

  // Redirect to home if no results
  if (!results || !Array.isArray(results)) {
    return (
      <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No results found</p>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const successfulResults = results.filter((r) => r.success);
  const failedResults = results.filter((r) => !r.success);

  // Copy extracted data to clipboard
  const handleCopyData = async (data, index) => {
    try {
      const jsonString = JSON.stringify(data, null, 2);
      await navigator.clipboard.writeText(jsonString);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  // Download extracted data as JSON file
  const handleDownloadJSON = (data, documentName, index) => {
    try {
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${
        documentName || `document-${index + 1}`
      }-extracted-data.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to download JSON:", err);
    }
  };

  // Download extracted data as CSV file
  const handleDownloadCSV = (data, documentName, index) => {
    try {
      // Convert object to CSV format
      const headers = Object.keys(data);
      const values = Object.values(data).map((val) => {
        if (val === null || val === undefined) return "";
        if (typeof val === "object") return JSON.stringify(val);
        return String(val).replace(/"/g, '""'); // Escape quotes
      });

      // Create CSV content
      const csvContent = [
        headers.map((h) => `"${h.replace(/"/g, '""')}"`).join(","),
        values.map((v) => `"${v}"`).join(","),
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${
        documentName || `document-${index + 1}`
      }-extracted-data.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to download CSV:", err);
    }
  };

  // Download extracted data as Excel file
  const handleDownloadExcel = (data, documentName, index) => {
    try {
      // Dynamic import of xlsx library
      import("xlsx").then((XLSX) => {
        // Create worksheet from data object
        const worksheet = XLSX.utils.json_to_sheet([data]);

        // Create workbook and add worksheet
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Extracted Data");

        // Generate Excel file and download
        XLSX.writeFile(
          workbook,
          `${documentName || `document-${index + 1}`}-extracted-data.xlsx`
        );
      });
    } catch (err) {
      console.error("Failed to download Excel:", err);
    }
  };

  return (
    <div className="min-h-screen p-6 bg-linear-to-br from-slate-50 to-blue-50">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 px-4 py-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
          <div className="bg-linear-to-r from-blue-600 via-blue-400 to-blue-600 rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-lg bg-white/20 backdrop-blur-sm">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white mb-1">
                  Processing Results
                </h1>
                {serviceName && (
                  <p className="text-blue-100 text-lg">
                    {serviceName} {department && `- ${department}`}
                  </p>
                )}
              </div>
            </div>
            <div className="flex gap-4 text-sm bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-300" />
                <span className="text-white font-semibold">
                  {successfulResults.length} Successful
                </span>
              </div>
              {failedResults.length > 0 && (
                <div className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-300" />
                  <span className="text-white font-semibold">
                    {failedResults.length} Failed
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* AI Validation Results */}
          {validationResults &&
            ((typeof validationResults === "object" &&
              !Array.isArray(validationResults) &&
              Object.keys(validationResults).length > 0) ||
              (Array.isArray(validationResults) &&
                validationResults.length > 0)) && (
              <div className="bg-linear-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-2 shadow-md hover:shadow-lg transition-all mt-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 bg-orange-500 rounded-lg shadow-sm">
                    <AlertCircle className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-sm font-bold text-orange-900 uppercase tracking-wide">
                    AI Validation Summary
                  </h4>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-lg p-2 border border-orange-100">
                  {/* Handle dictionary format (grouped by document type) */}
                  {typeof validationResults === "object" &&
                  !Array.isArray(validationResults) ? (
                    <div className="space-y-4">
                      {Object.entries(validationResults).map(
                        ([docType, issues]) => (
                          <div key={docType} className="space-y-2">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                              <h5 className="text-sm font-bold text-orange-800 uppercase tracking-wide">
                                {docType
                                  .replace(/_/g, " ")
                                  .replace(/\b\w/g, (l) => l.toUpperCase())}
                              </h5>
                              <span className="text-xs text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
                                {issues.length}{" "}
                                {issues.length === 1 ? "issue" : "issues"}
                              </span>
                            </div>
                            <div className="ml-4 space-y-2">
                              {issues.map((issue, index) => (
                                <div
                                  key={index}
                                  className="flex items-start gap-3 p-3 bg-orange-50/50 rounded-lg border border-orange-100 hover:bg-orange-50 transition-colors"
                                >
                                  <div className="mt-0.5 shrink-0">
                                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                                  </div>
                                  <p className="text-sm font-medium text-orange-900 flex-1">
                                    {issue}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  ) : (
                    /* Fallback: Handle array format (backward compatibility) */
                    <div className="space-y-3">
                      {validationResults.map((validation, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-3 bg-orange-50/50 rounded-lg border border-orange-100 hover:bg-orange-50 transition-colors"
                        >
                          <div className="mt-0.5 shrink-0">
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                          </div>
                          <p className="text-sm font-medium text-orange-900 flex-1">
                            {validation}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
        </div>

        {/* Results List */}
        <div className="space-y-4">
          {results.map((result, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-sm border ${
                result.success ? "border-green-200" : "border-red-200"
              } p-6`}
            >
              {/* Document Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3 flex-1">
                  {result.success ? (
                    <CheckCircle2 className="w-6 h-6 text-green-600 mt-0.5 shrink-0" />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-600 mt-0.5 shrink-0" />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">
                      {result.documentName ||
                        result.file_name ||
                        `Document ${index + 1}`}
                    </h3>
                    <p className="text-sm text-gray-500">
                      File: {result.fileName || result.file_name}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    result.success
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {result.success ? "Success" : "Failed"}
                </span>
              </div>

              {/* Success Content */}
              {result.success && (
                <div className="space-y-4 mt-4">
                  {/* Highlighted Grid Layout for Document Type and OCR Confidence */}
                  {(result.document_type ||
                    (result.ocr_confidence !== null &&
                      result.ocr_confidence !== undefined)) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Document Type - Left Side */}
                      {result.document_type && (
                        <div className="bg-linear-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-2 shadow-md hover:shadow-lg transition-all">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="p-2.5 bg-blue-500 rounded-lg shadow-sm">
                              <FileText className="w-5 h-5 text-white" />
                            </div>
                            <h4 className="text-sm font-bold text-blue-900 uppercase tracking-wide">
                              Document Type
                            </h4>
                          </div>
                          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-2 border border-blue-100">
                            <p className="text-lg font-semibold text-blue-900">
                              {result.document_type}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* OCR Confidence - Right Side */}
                      {result.ocr_confidence !== null &&
                        result.ocr_confidence !== undefined && (
                          <div
                            className={`bg-linear-to-br ${
                              result.ocr_confidence >= 0.7
                                ? "from-green-50 to-emerald-50 border-green-200"
                                : result.ocr_confidence >= 0.5
                                ? "from-yellow-50 to-amber-50 border-yellow-200"
                                : "from-red-50 to-orange-50 border-red-200"
                            } border rounded-xl p-2 shadow-md hover:shadow-lg transition-all`}
                          >
                            <div className="flex items-center gap-3 mb-3">
                              <div
                                className={`p-2.5 rounded-lg shadow-sm ${
                                  result.ocr_confidence >= 0.7
                                    ? "bg-green-500"
                                    : result.ocr_confidence >= 0.5
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                                }`}
                              >
                                <CheckCircle2 className="w-5 h-5 text-white" />
                              </div>
                              <h4
                                className={`text-sm font-bold uppercase tracking-wide ${
                                  result.ocr_confidence >= 0.7
                                    ? "text-green-900"
                                    : result.ocr_confidence >= 0.5
                                    ? "text-yellow-900"
                                    : "text-red-900"
                                }`}
                              >
                                OCR Confidence
                              </h4>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-lg p-2 border border-gray-100">
                              <div className="flex items-center justify-between mb-3">
                                <span
                                  className={`text-2xl font-bold ${
                                    result.ocr_confidence >= 0.7
                                      ? "text-green-700"
                                      : result.ocr_confidence >= 0.5
                                      ? "text-yellow-700"
                                      : "text-red-700"
                                  }`}
                                >
                                  {(result.ocr_confidence * 100).toFixed(1)}%
                                </span>
                                <span
                                  className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                                    result.ocr_confidence >= 0.7
                                      ? "bg-green-500 text-white"
                                      : result.ocr_confidence >= 0.5
                                      ? "bg-yellow-500 text-white"
                                      : "bg-red-500 text-white"
                                  }`}
                                >
                                  {result.ocr_confidence >= 0.7
                                    ? "High"
                                    : result.ocr_confidence >= 0.5
                                    ? "Medium"
                                    : "Low"}
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-inner">
                                <div
                                  className={`h-3 rounded-full transition-all duration-500 shadow-sm ${
                                    result.ocr_confidence >= 0.7
                                      ? "bg-linear-to-r from-green-400 to-green-600"
                                      : result.ocr_confidence >= 0.5
                                      ? "bg-linear-to-r from-yellow-400 to-yellow-600"
                                      : "bg-linear-to-r from-red-400 to-red-600"
                                  }`}
                                  style={{
                                    width: `${result.ocr_confidence * 100}%`,
                                  }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        )}
                    </div>
                  )}

                  {result.extracted_data &&
                    Object.keys(result.extracted_data).length > 0 && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            Extracted Data
                          </h4>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                handleCopyData(result.extracted_data, index)
                              }
                              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200 hover:border-blue-300"
                              title="Copy to clipboard"
                            >
                              {copiedIndex === index ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>

                            {/* Download Dropdown Menu */}
                            <div className="relative">
                              <button
                                onClick={() =>
                                  setDownloadMenuOpen((prev) => ({
                                    ...prev,
                                    [index]: !prev[index],
                                  }))
                                }
                                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition-colors border border-green-200 hover:border-green-300"
                                title="Download options"
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>Download</span>
                                <ChevronDown className="w-3 h-3" />
                              </button>

                              {downloadMenuOpen[index] && (
                                <>
                                  {/* Backdrop to close menu */}
                                  <div
                                    className="fixed inset-0 z-10"
                                    onClick={() =>
                                      setDownloadMenuOpen((prev) => ({
                                        ...prev,
                                        [index]: false,
                                      }))
                                    }
                                  ></div>

                                  {/* Dropdown Menu */}
                                  <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-20 py-1">
                                    <button
                                      onClick={() => {
                                        handleDownloadJSON(
                                          result.extracted_data,
                                          result.documentName ||
                                            result.file_name ||
                                            `Document ${index + 1}`,
                                          index
                                        );
                                        setDownloadMenuOpen((prev) => ({
                                          ...prev,
                                          [index]: false,
                                        }));
                                      }}
                                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    >
                                      <FileJson className="w-4 h-4 text-blue-600" />
                                      <span>Download as JSON</span>
                                    </button>
                                    <button
                                      onClick={() => {
                                        handleDownloadCSV(
                                          result.extracted_data,
                                          result.documentName ||
                                            result.file_name ||
                                            `Document ${index + 1}`,
                                          index
                                        );
                                        setDownloadMenuOpen((prev) => ({
                                          ...prev,
                                          [index]: false,
                                        }));
                                      }}
                                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    >
                                      <FileCode className="w-4 h-4 text-green-600" />
                                      <span>Download as CSV</span>
                                    </button>
                                    <button
                                      onClick={() => {
                                        handleDownloadExcel(
                                          result.extracted_data,
                                          result.documentName ||
                                            result.file_name ||
                                            `Document ${index + 1}`,
                                          index
                                        );
                                        setDownloadMenuOpen((prev) => ({
                                          ...prev,
                                          [index]: false,
                                        }));
                                      }}
                                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    >
                                      <FileSpreadsheet className="w-4 h-4 text-orange-600" />
                                      <span>Download as Excel</span>
                                    </button>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                          {Object.entries(result.extracted_data).map(
                            ([key, value]) => (
                              <div
                                key={key}
                                className="flex justify-between items-start border-b border-gray-200 pb-2 last:border-0"
                              >
                                <span className="font-medium text-gray-700 capitalize">
                                  {key.replace(/_/g, " ")}:
                                </span>
                                <span className="text-gray-900 text-right ml-4">
                                  {typeof value === "object"
                                    ? JSON.stringify(value)
                                    : String(value)}
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}

                  {result.ocr_text && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        OCR Text
                      </h4>
                      <div className="bg-gray-50 rounded-lg p-4 max-h-48 overflow-y-auto">
                        <p className="text-sm text-gray-700 whitespace-pre-wrap">
                          {result.ocr_text}
                        </p>
                      </div>
                    </div>
                  )}

                  {result.errors && result.errors.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-yellow-700 mb-2 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        Warnings
                      </h4>
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <ul className="list-disc list-inside space-y-1 text-sm text-yellow-800">
                          {result.errors.map((error, idx) => (
                            <li key={idx}>{error}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Error Content */}
              {!result.success && (
                <div className="mt-4">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-red-900 mb-2 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      Error Details
                    </h4>
                    <p className="text-red-800">
                      {result.error || "Unknown error occurred"}
                    </p>
                    {result.errors && result.errors.length > 0 && (
                      <ul className="list-disc list-inside mt-2 space-y-1 text-sm text-red-700">
                        {result.errors.map((error, idx) => (
                          <li key={idx}>{error}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-6 py-3 bg-linear-to-r from-blue-600 via-blue-400 to-blue-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:via-blue-500 hover:to-blue-700 transition-all shadow-md hover:shadow-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
