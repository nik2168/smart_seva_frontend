import { Upload, FileText, X } from 'lucide-react'

const DocumentUpload = ({ file, onFileChange, onRemove }) => {
  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      onFileChange(selectedFile)
    }
  }

  return (
    <div className="w-full">
      {!file ? (
        <label className="block cursor-pointer">
          <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all duration-300">
            <Upload className="w-8 h-8 mx-auto mb-2 text-blue-600" />
            <p className="text-sm font-medium mb-1 text-gray-700">Click to upload or drag and drop</p>
            <p className="text-xs text-gray-500">
              Any document type (Images, PDF, etc.)
            </p>
          </div>
          <input
            type="file"
            className="hidden"
            onChange={handleFileSelect}
          />
        </label>
      ) : (
        <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-blue-600" />
            <div>
              <p className="font-medium text-sm text-gray-900">{file.name}</p>
              <p className="text-xs text-gray-500">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
          <button
            onClick={onRemove}
            className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors"
            aria-label="Remove file"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      )}
    </div>
  )
}

export default DocumentUpload

