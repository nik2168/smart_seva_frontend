import { Shield, FileCheck, Zap, Users, Award, CheckCircle2 } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <FileCheck className="w-8 h-8" />,
      title: "Document Verification",
      description: "Automated verification of government documents with high accuracy OCR technology",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Fast Processing",
      description: "Quick document processing and verification within minutes",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure & Reliable",
      description: "Your documents are processed securely with enterprise-grade security",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Citizen-Centric",
      description: "Designed to make government services accessible and user-friendly",
    },
  ];

  const stats = [
    { label: "Services Available", value: "50+" },
    { label: "Documents Processed", value: "100K+" },
    { label: "Success Rate", value: "98%" },
    { label: "User Satisfaction", value: "4.8/5" },
  ];

  const benefits = [
    "AI-powered document verification",
    "Multi-language OCR support",
    "Real-time processing status",
    "Detailed verification reports",
    "Mobile-friendly interface",
    "24/7 availability",
  ];

  return (
    <div className="min-h-screen p-6 bg-linear-to-br from-slate-50 to-blue-50">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <div className="bg-linear-to-r from-blue-600 via-blue-400 to-blue-600 rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-white/20 backdrop-blur-sm">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white mb-1">
                  About AP Seva Portal
                </h1>
                <p className="text-blue-100">
                  A comprehensive digital platform for Andhra Pradesh Revenue Department services,
                  powered by advanced AI and OCR technology
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center"
            >
              <div className="text-2xl font-bold text-blue-600 mb-1">{stat.value}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-blue-100 text-blue-600 flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-blue-100">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Our Mission</h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            To provide citizens of Andhra Pradesh with a seamless, transparent, and efficient
            platform for accessing government services. We leverage cutting-edge technology
            to reduce processing time, eliminate errors, and ensure the highest standards
            of document verification.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our platform is designed to bridge the gap between citizens and government services,
            making it easier than ever to submit, verify, and track document processing for
            various revenue department services.
          </p>
        </div>

        {/* Benefits Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Platform Benefits
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Section */}
        <div className="mb-8">
          <div className="bg-linear-to-r from-blue-600 via-blue-400 to-blue-600 rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">
              Technology Stack
            </h2>
            <p className="text-blue-100">
              Built with modern technologies for optimal performance and user experience
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-2">AI & OCR</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Advanced OCR with PaddleOCR and EasyOCR for accurate text extraction
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-2">Fast Processing</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                High-performance backend with FastAPI for rapid document processing
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-2">Modern UI</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Responsive React interface with Tailwind CSS for optimal user experience
              </p>
            </div>
          </div>
        </div>

        {/* Contact/Support Section */}
        <div className="mb-8">
          <div className="bg-linear-to-r from-blue-600 via-blue-400 to-blue-600 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-white mb-4">
              Need Help?
            </h2>
            <p className="text-blue-100 mb-4">
              For support and inquiries, please contact the Revenue Department helpdesk
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-white bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div>📧 support@apseva.gov.in</div>
              <div>📞 1800-XXX-XXXX</div>
              <div>🕒 Mon-Sat: 9 AM - 6 PM</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

