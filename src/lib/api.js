import server from './config.js'

const API_BASE = `${server}/api`

// Log API configuration for debugging
console.log('API Configuration:', {
  server,
  apiBase: API_BASE,
  env: import.meta.env.VITE_SERVER_URL
})

/**
 * Summarize multiple documents using AI
 * @param {File[]} files - Array of document files (images or PDFs)
 * @returns {Promise<Object>} Batch summary response with results for each document
 */
export const summarizeDocuments = async (files) => {
  try {
    const formData = new FormData()
    
    // Append all files to FormData
    files.forEach((file) => {
      formData.append('files', file)
    })

    console.log('Sending request to:', `${API_BASE}/summarize`)
    console.log('Number of files:', files.length)

    const response = await fetch(`${API_BASE}/summarize`, {
      method: 'POST',
      body: formData,
      // Don't set Content-Type header, let browser set it with boundary for multipart/form-data
    })

    console.log('Response status:', response.status)

    if (!response.ok) {
      let errorMessage = `HTTP error! status: ${response.status}`
      try {
        const errorData = await response.json()
        errorMessage = errorData.detail || errorData.message || errorMessage
      } catch (e) {
        // If response is not JSON, try to get text
        try {
          const text = await response.text()
          errorMessage = text || errorMessage
        } catch (e2) {
          // Keep default error message
        }
      }
      throw new Error(errorMessage)
    }

    const result = await response.json()
    console.log('AI summary result:', result)
    return result
  } catch (error) {
    console.error('AI summary error:', error)
    
    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error(
        `Failed to connect to server. Please make sure the backend is running at ${API_BASE}. ` +
        `Error: ${error.message}`
      )
    }
    
    // Re-throw with original message if it's already an Error
    if (error instanceof Error) {
      throw error
    }
    
    // Handle other errors
    throw new Error(error.message || 'An unexpected error occurred')
  }
}

/**
 * Verify document (legacy - kept for backward compatibility)
 * @param {File} file - Document file (image or PDF)
 * @returns {Promise<Object>} Verification response
 * @deprecated Use summarizeDocument instead
 */
export const verifyDocument = async (file) => {
  return summarizeDocument(file)
}

/**
 * Health check endpoint
 * @returns {Promise<Object>} Health status
 */
export const checkHealth = async () => {
  try {
    const response = await fetch(`${API_BASE}/health`)
    return await response.json()
  } catch (error) {
    console.error('Health check error:', error)
    throw error
  }
}

