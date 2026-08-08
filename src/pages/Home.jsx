import { Link } from "react-router-dom";
import {
  Leaf,
  Upload,
  Brain,
  ShieldCheck,
  Zap,
  ArrowRight,
} from "lucide-react";

function Home() {
  return (
    <div className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-green-600 p-2 rounded-xl">
              <Leaf className="text-white" size={24} />
            </div>

            <span className="text-xl md:text-2xl font-bold text-green-700">
              LeafLens AI
            </span>
          </Link>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-green-600 font-semibold">
              Home
            </Link>

            <Link to="/about" className="hover:text-green-600">
              About
            </Link>

            <Link to="/login" className="hover:text-green-600">
              Login
            </Link>

            <Link
              to="/register"
              className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
            >
              Register
            </Link>
          </div>

        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center relative overflow-hidden">

        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=2000&q=80')",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 w-full">

          <div className="max-w-3xl text-white">

            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-4 py-2 rounded-full mb-6">
              <Brain size={18} />
              AI-Powered Plant Disease Detection
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Detect Plant
              <span className="block text-green-300">
                Diseases With AI
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
              Upload a photo of a plant leaf and LeafLens AI
              analyzes the image to identify possible diseases
              and provide useful information.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">

              <Link
                to="/dashboard"
                className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 px-7 py-4 rounded-xl font-semibold transition"
              >
                <Upload size={20} />
                Detect Disease
              </Link>

              <Link
                to="/about"
                className="flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-md px-7 py-4 rounded-xl font-semibold"
              >
                Learn More
                <ArrowRight size={20} />
              </Link>

            </div>

          </div>

        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">

            <p className="text-green-600 font-semibold">
              FEATURES
            </p>

            <h2 className="text-4xl font-bold mt-2">
              Smart Plant Protection
            </h2>

            <p className="text-gray-600 mt-4">
              Simple tools powered by artificial intelligence.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <Feature
              icon={<Brain />}
              title="AI Detection"
              text="Analyze plant leaf images using an AI disease detection model."
            />

            <Feature
              icon={<Zap />}
              title="Fast Results"
              text="Receive prediction results quickly after uploading a leaf image."
            />

            <Feature
              icon={<ShieldCheck />}
              title="Easy & Secure"
              text="A simple and secure platform designed for easy use."
            />

          </div>

        </div>

      </section>

      {/* How it works */}
      <section className="py-24">

        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center mb-14">

            <p className="text-green-600 font-semibold">
              HOW IT WORKS
            </p>

            <h2 className="text-4xl font-bold mt-2">
              Detect Disease in 3 Steps
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-10 text-center">

            <Step
              number="01"
              title="Upload"
              text="Upload a clear image of a plant leaf."
            />

            <Step
              number="02"
              title="Analyze"
              text="Our AI model analyzes the leaf image."
            />

            <Step
              number="03"
              title="Get Result"
              text="View the predicted disease and information."
            />

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-white py-10">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <div className="flex justify-center items-center gap-2 mb-3">
            <Leaf className="text-green-400" />
            <span className="text-xl font-bold">
              LeafLens AI
            </span>
          </div>

          <p className="text-gray-400">
            AI-powered plant disease detection.
          </p>

          <p className="text-gray-500 mt-4 text-sm">
            © 2026 LeafLens AI
          </p>

        </div>

      </footer>

    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border hover:shadow-lg transition">

      <div className="w-14 h-14 flex items-center justify-center bg-green-100 text-green-600 rounded-xl mb-5">
        {icon}
      </div>

      <h3 className="text-xl font-bold mb-3">
        {title}
      </h3>

      <p className="text-gray-600">
        {text}
      </p>

    </div>
  );
}

function Step({ number, title, text }) {
  return (
    <div>

      <div className="w-16 h-16 mx-auto bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-5">
        {number}
      </div>

      <h3 className="text-xl font-bold mb-2">
        {title}
      </h3>

      <p className="text-gray-600">
        {text}
      </p>

    </div>
  );
}

export default Home;