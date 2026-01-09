import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  Upload,
  FileText,
  X,
  Paperclip,
  Send,
  Loader2,
  CheckCircle2,
  Building2,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { summarizeDocuments } from "../lib/api.js";
import { SERVICES_DATA } from "../lib/data.js";

// Services Data Configuration

const Home = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1); // 1: Service Selection, 2: Document Upload
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState({}); // { docIndex: file }
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const selectedService = SERVICES_DATA.find(
    (service) => service.id === selectedServiceId
  );

  const handleUpload = (serviceId, docIndex) => {
    console.log(
      `Uploading document for service ${serviceId}, document index ${docIndex}`
    );
    // Placeholder function - actual upload logic will be implemented later
  };

  const handleFileSelect = (docIndex, file) => {
    if (file) {
      setUploadedFiles((prev) => ({
        ...prev,
        [docIndex]: file,
      }));
      handleUpload(selectedServiceId, docIndex);
    }
  };

  const handleRemoveFile = (docIndex) => {
    setUploadedFiles((prev) => {
      const newFiles = { ...prev };
      delete newFiles[docIndex];
      return newFiles;
    });
  };

  const handleServiceSelect = (serviceId) => {
    setSelectedServiceId(serviceId);
    setUploadedFiles({});
    setSubmitError(null);
    // Navigate to step 2 after selecting service
    setCurrentStep(2);
  };

  const handleBackToServiceSelection = () => {
    setCurrentStep(1);
    setUploadedFiles({});
    setSubmitError(null);
  };

  const handleSubmit = async () => {
    if (!selectedService || Object.keys(uploadedFiles).length === 0) {
      setSubmitError(
        "Please select a service and upload at least one document"
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Prepare files array with metadata
      const filesArray = [];
      const filesMetadata = [];

      for (const [docIndex, file] of Object.entries(uploadedFiles)) {
        filesArray.push(file);
        filesMetadata.push({
          documentIndex: parseInt(docIndex),
          documentName:
            selectedService.documents[parseInt(docIndex)]?.name || "Unknown",
          fileName: file.name,
        });
      }

      // Send all files at once to the API
      const batchResult = await summarizeDocuments(filesArray);

      // Combine API results with metadata
      const resultsWithMetadata = batchResult.results.map((result, index) => ({
        ...result,
        ...filesMetadata[index],
      }));

      // Navigate to results page with data
      navigate("/results", {
        state: {
          results: resultsWithMetadata,
          serviceName: selectedService.serviceName,
          department: selectedService.department,
          validationResults: batchResult.validation_results || {},
        },
      });
    } catch (error) {
      setSubmitError(
        error.message || "Failed to submit documents. Please try again."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen p-6 bg-linear-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <div className="bg-linear-to-r from-blue-600 via-blue-400 to-blue-600 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-white/20 backdrop-blur-sm">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white mb-1">
                    Documents OCR Service
                  </h1>
                  <p className="text-blue-100">
                    {currentStep === 1
                      ? "Select a service to get started"
                      : `Step ${currentStep} of 2: Upload Documents`}
                  </p>
                </div>
              </div>
              {/* Step Indicator */}
              <div className="flex items-center gap-2">
                <div
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    currentStep >= 1
                      ? "bg-white text-blue-600"
                      : "bg-white/20 text-white"
                  }`}
                >
                  1
                </div>
                <div className="w-8 h-0.5 bg-white/30"></div>
                <div
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    currentStep >= 2
                      ? "bg-white text-blue-600"
                      : "bg-white/20 text-white"
                  }`}
                >
                  2
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Step 1: Service Selection */}
          {currentStep === 1 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Building2 className="w-6 h-6 text-blue-600" />
                Step 1: Select Service
              </h2>

              {/* Service Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SERVICES_DATA.map((service) => {
                  const isSelected = selectedServiceId === service.id;
                  return (
                    <button
                      key={service.id}
                      onClick={() => handleServiceSelect(service.id)}
                      className={`relative p-4 rounded-lg border-2 transition-all duration-300 text-left hover:scale-[1.02] ${
                        isSelected
                          ? "border-blue-600 bg-linear-to-r from-blue-50 to-blue-100 shadow-md"
                          : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <FileText
                              className={`w-5 h-5 ${
                                isSelected ? "text-blue-600" : "text-gray-400"
                              }`}
                            />
                            <h3
                              className={`font-semibold ${
                                isSelected ? "text-blue-700" : "text-gray-800"
                              }`}
                            >
                              {service.serviceName}
                            </h3>
                          </div>
                          <p className="text-xs text-gray-500">
                            {service.documents.length} document
                            {service.documents.length !== 1 ? "s" : ""} required
                          </p>
                        </div>
                        {isSelected && (
                          <div className="shrink-0">
                            <div className="p-1.5 rounded-full bg-blue-600">
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            </div>
                          </div>
                        )}
                      </div>
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Document Upload */}
          {currentStep === 2 && selectedService && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              {/* Back Button */}
              <button
                onClick={handleBackToServiceSelection}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 px-4 py-2 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Service Selection</span>
              </button>

              {/* Selected Service Info */}
              <div className="mb-6 p-4 bg-linear-to-r from-blue-600 via-blue-400 to-blue-600 rounded-lg text-white">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-semibold">
                    {selectedService.serviceName}
                  </span>
                </div>
                <p className="text-sm text-blue-100">
                  Department: {selectedService.department} •{" "}
                  {selectedService.documents.length} document
                  {selectedService.documents.length !== 1 ? "s" : ""} required
                </p>
              </div>

              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <Upload className="w-5 h-5 text-blue-600" />
                  Step 2: Upload Documents
                </h2>
                <div className="flex items-center gap-2 text-xs text-gray-600 mb-4">
                  <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded font-semibold">
                    {selectedService.documents.filter((d) => d.required).length}{" "}
                    Mandatory
                  </span>
                  <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded font-semibold">
                    {
                      selectedService.documents.filter((d) => !d.required)
                        .length
                    }{" "}
                    Optional
                  </span>
                </div>
              </div>

              {/* Compact Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedService.documents.map((doc, index) => {
                  const uploadedFile = uploadedFiles[index];

                  return (
                    <div
                      key={index}
                      className={`border rounded-lg p-3 transition-all ${
                        uploadedFile
                          ? "border-green-300 bg-green-50"
                          : "border-gray-200 hover:border-blue-300 bg-white"
                      }`}
                    >
                      {/* Document Name & Badge */}
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-gray-900 truncate">
                            {doc.name}
                          </h3>
                        </div>
                        <span
                          className={`px-1.5 py-0.5 rounded text-xs font-semibold shrink-0 ${
                            doc.required
                              ? "bg-red-100 text-red-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {doc.required ? "Req" : "Opt"}
                        </span>
                      </div>

                      {/* Upload Area */}
                      {!uploadedFile ? (
                        <label className="block cursor-pointer">
                          <div className="border-2 border-dashed border-blue-300 rounded p-3 text-center hover:border-blue-500 hover:bg-blue-50 transition-all group">
                            <div className="flex flex-col items-center gap-1">
                              <Paperclip className="w-4 h-4 text-blue-600 group-hover:text-blue-700" />
                              <span className="text-xs font-medium text-blue-600 group-hover:text-blue-700">
                                Upload
                              </span>
                            </div>
                          </div>
                          <input
                            type="file"
                            className="hidden"
                            accept="image/*,.pdf"
                            onChange={(e) =>
                              handleFileSelect(index, e.target.files[0])
                            }
                          />
                        </label>
                      ) : (
                        <div className="flex items-center justify-between gap-2 p-2 bg-white rounded border border-green-200">
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-gray-900 truncate">
                                {uploadedFile.name}
                              </p>
                              <p className="text-xs text-gray-500">
                                {(uploadedFile.size / 1024 / 1024).toFixed(2)}{" "}
                                MB
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleRemoveFile(index)}
                            className="p-1 hover:bg-red-100 rounded transition-colors shrink-0"
                            aria-label="Remove file"
                          >
                            <X className="w-3 h-3 text-gray-500 hover:text-red-600" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Submit Button */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={handleSubmit}
                  disabled={
                    isSubmitting || Object.keys(uploadedFiles).length === 0
                  }
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-linear-to-r from-blue-600 via-blue-400 to-blue-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:via-blue-500 hover:to-blue-700 disabled:from-blue-400 disabled:via-blue-300 disabled:to-blue-400 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Processing Documents...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Submit Documents</span>
                    </>
                  )}
                </button>
              </div>

              {/* Submit Error */}
              {submitError && (
                <div className="mt-6 bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800 font-medium">{submitError}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
