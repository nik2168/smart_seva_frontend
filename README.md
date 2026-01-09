# Smart Seva Web Application

A modern React-based web application for document verification and processing. Built with Vite, React Router, and TailwindCSS, providing an intuitive interface for uploading documents and viewing verification results.

## 🚀 Features

- **Modern UI**: Beautiful, responsive interface built with TailwindCSS
- **Document Upload**: Drag-and-drop file upload with support for multiple file types
- **Batch Processing**: Upload and process multiple documents simultaneously
- **Real-time Results**: View OCR results, extracted data, and AI summaries
- **Export Functionality**: Export results to Excel format
- **Form Fields**: Dynamic form field management for document verification
- **Results Dashboard**: Comprehensive view of verification results and validation issues
- **Fast Development**: Hot Module Replacement (HMR) for instant updates

## 📋 Prerequisites

- **Node.js**: >= 18.x (recommended: 20.x or later)
- **npm**: >= 9.x (comes with Node.js)
- **Smart Seva API Server**: The backend API server must be running (see [server README](../server/README.md))

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd smart_seva/web
```

### 2. Install dependencies

```bash
npm install
```

This will install all required packages including:

- React 19
- React Router 7
- Vite
- TailwindCSS 4
- Lucide React (icons)
- XLSX (Excel export)

### 3. Configure API endpoint

Create a `.env` file in the `web` directory:

```bash
# API Server URL
VITE_SERVER_URL=http://localhost:8000
```

**Note**: If `VITE_SERVER_URL` is not set, it defaults to `http://localhost:8000`

### 4. Start the development server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

**Important**: Make sure the Smart Seva API server is running on `http://localhost:8000` (or your configured endpoint).

## 📚 Available Scripts

### Development

```bash
# Start development server with HMR
npm run dev
```

### Production Build

```bash
# Build for production
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Preview Production Build

```bash
# Preview production build locally
npm run preview
```

### Linting

```bash
# Run ESLint
npm run lint
```

## 🏗️ Project Structure

```
web/
├── public/
│   └── vite.svg           # Public assets
├── src/
│   ├── assets/
│   │   └── react.svg      # Static assets
│   ├── components/
│   │   ├── DocumentUpload.jsx    # File upload component
│   │   ├── FormFields.jsx        # Form fields management
│   │   └── VerificationResult.jsx # Results display
│   ├── layouts/
│   │   └── layout.jsx     # Main layout component
│   ├── pages/
│   │   ├── home.jsx       # Home page
│   │   ├── about.jsx      # About page
│   │   └── results.jsx    # Results page
│   ├── lib/
│   │   ├── api.js         # API client functions
│   │   ├── config.js      # Configuration
│   │   └── data.js        # Data utilities
│   ├── App.jsx            # Main App component
│   ├── App.css            # App styles
│   ├── index.css          # Global styles
│   └── main.jsx           # Application entry point
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
├── package.json           # Dependencies and scripts
└── README.md
```

## 🎨 Technology Stack

- **React 19**: UI library
- **React Router 7**: Client-side routing
- **Vite**: Build tool and dev server
- **TailwindCSS 4**: Utility-first CSS framework
- **Lucide React**: Icon library
- **XLSX**: Excel file generation

## 🔧 Configuration

### API Endpoint

Configure the API server URL via environment variable:

```bash
# .env
VITE_SERVER_URL=http://localhost:8000
```

Or modify `src/lib/config.js`:

```javascript
const server = import.meta.env.VITE_SERVER_URL || "http://localhost:8000";
```

### Build Configuration

Modify `vite.config.js` for custom build settings:

```javascript
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:8000",
    },
  },
});
```

## 📱 Usage

### Uploading Documents

1. Navigate to the home page
2. Click "Upload Documents" or drag and drop files
3. Supported formats: JPEG, PNG, GIF, BMP, WebP, PDF
4. Select multiple files for batch processing
5. Click "Process Documents"

### Viewing Results

1. After processing, results are displayed automatically
2. View extracted OCR text
3. Review structured data fields
4. Check validation issues across documents
5. Export results to Excel if needed

### Form Fields

- Add custom form fields for verification
- Fields are validated against extracted document data
- View mismatches and validation issues

## 🐛 Troubleshooting

### Issue: API connection error

**Solution**:

- Verify the API server is running: `curl http://localhost:8000/health`
- Check `VITE_SERVER_URL` in `.env` matches your API server URL
- Ensure CORS is properly configured on the API server

### Issue: Port already in use

**Solution**: Vite will automatically use the next available port, or specify a custom port:

```bash
npm run dev -- --port 3000
```

### Issue: Build errors

**Solution**:

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: TailwindCSS styles not applying

**Solution**: Ensure TailwindCSS plugin is properly configured in `vite.config.js`:

```javascript
import tailwindcss from "@tailwindcss/vite";
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Static Hosting

The `dist/` folder contains static files that can be deployed to:

- **Vercel**: `vercel deploy`
- **Netlify**: Drag and drop `dist/` folder
- **GitHub Pages**: Configure build output to `dist/`
- **AWS S3**: Upload `dist/` contents to S3 bucket

### Environment Variables in Production

Set `VITE_SERVER_URL` in your hosting platform's environment variables:

- **Vercel**: Project Settings → Environment Variables
- **Netlify**: Site Settings → Environment Variables
- **AWS**: Use CloudFront or Lambda@Edge for environment variables

## 🔒 Security Considerations

- API endpoints are called from the client-side
- Ensure CORS is properly configured on the API server
- Consider using environment variables for sensitive configuration
- Implement rate limiting on the API server
- Use HTTPS in production

## 📝 License

[Add your license here]

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Contact

[Add contact information or maintainer details]

---

**Note**: This application requires the Smart Seva API server to be running. See the [server README](../server/README.md) for API setup instructions.
