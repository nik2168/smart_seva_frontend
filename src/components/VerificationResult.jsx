import { X, FileText, Eye, Sparkles } from 'lucide-react'

const VerificationResult = ({ result, isOpen, onClose }) => {
  if (!isOpen || !result) return null

  const documentType = result.document_type || 'Unknown'
  const documentTypeConfidence = result.document_type_confidence || 0.0
  const extractedData = result.extracted_data || {}
  const ocrText = result.ocr_text || ''

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-md">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-blue-200 bg-blue-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-blue-600" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  AI Document Summary
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {documentType}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Confidence: {(documentTypeConfidence * 100).toFixed(1)}%
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/50 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
          <p className="text-sm text-gray-700 mt-2">
            Document analyzed and summarized using AI. Extracted data is displayed below.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Document Type Confidence */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">Document Type Confidence</p>
                <p className="text-xs text-gray-600 mt-1">AI confidence in document type detection</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-blue-600">
                  {(documentTypeConfidence * 100).toFixed(1)}%
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  {documentTypeConfidence >= 0.8 ? 'High Confidence' : documentTypeConfidence >= 0.5 ? 'Medium Confidence' : 'Low Confidence'}
                </p>
              </div>
            </div>
          </div>

          {/* Extracted Data */}
          {Object.keys(extractedData).length > 0 && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">Extracted Data</h3>
                <span className="text-xs text-gray-500 ml-2">
                  ({Object.keys(extractedData).length} fields)
                </span>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(extractedData)
                  .filter(([key, value]) => value !== null && value !== undefined && value !== '')
                  .map(([key, value]) => (
                    <div key={key} className="bg-white p-3 rounded-lg border border-gray-200">
                      <p className="text-xs text-gray-600 mb-1 capitalize">
                        {key.replace(/_/g, ' ')}
                      </p>
                      <p className="text-sm font-medium text-gray-900">
                        {String(value)}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* OCR Extracted Text */}
          {ocrText && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                <Eye className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">OCR Extracted Text</h3>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4 max-h-48 overflow-y-auto">
                <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono">
                  {ocrText}
                </pre>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {ocrText.length} characters extracted
              </p>
            </div>
          )}

          {/* Errors */}
          {result.errors && result.errors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-red-600 mb-2">Errors</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-red-700">
                {result.errors.map((error, idx) => (
                  <li key={idx}>{error}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default VerificationResult

