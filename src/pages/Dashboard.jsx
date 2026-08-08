import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Leaf,
  Upload,
  Image as ImageIcon,
  History,
  User,
  LogOut,
  X,
} from "lucide-react";

function Dashboard() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setSelectedImage(null);
    setPreview(null);
  };

  const handleDetect = () => {
    if (!selectedImage) {
      alert("Please upload a leaf image first.");
      return;
    }

    alert("Image uploaded successfully. AI detection will be connected next.");
  };

  return (
    <div className="min-h-screen bg-green-50">

      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-2">
            <div className="bg-green-600 p-2 rounded-xl">
              <Leaf className="text-white" size={24} />
            </div>

            <span className="text-xl font-bold text-green-700">
              LeafLens AI
            </span>
          </Link>

          <div className="flex items-center gap-5">

            <Link
              to="/history"
              className="hidden md:flex items-center gap-2 text-gray-600 hover:text-green-600"
            >
              <History size={18} />
              History
            </Link>

            <Link
              to="/profile"
              className="hidden md:flex items-center gap-2 text-gray-600 hover:text-green-600"
            >
              <User size={18} />
              Profile
            </Link>

            <Link
              to="/"
              className="flex items-center gap-2 text-red-500 hover:text-red-600"
            >
              <LogOut size={18} />
              Logout
            </Link>

          </div>

        </div>
      </nav>

      {/* Dashboard */}
      <main className="max-w-6xl mx-auto px-6 py-12">

        {/* Welcome */}
        <div className="mb-10">

          <p className="text-green-600 font-semibold">
            LEAFLENS DASHBOARD
          </p>

          <h1 className="text-4xl font-bold mt-2">
            Detect Plant Diseases 🌿
          </h1>

          <p className="text-gray-600 mt-3">
            Upload a clear image of a plant leaf to analyze it
            using AI.
          </p>

        </div>

        {/* Upload Area */}
        <div className="bg-white rounded-2xl shadow-lg p-8">

          <div className="text-center">

            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <Upload className="text-green-600" size={30} />
            </div>

            <h2 className="text-2xl font-bold mt-5">
              Upload Leaf Image
            </h2>

            <p className="text-gray-500 mt-2">
              JPG, JPEG or PNG images are supported
            </p>

          </div>

          {/* Upload */}
          {!preview && (
            <label className="mt-8 block border-2 border-dashed border-green-300 rounded-2xl p-12 text-center cursor-pointer hover:bg-green-50 transition">

              <ImageIcon
                className="mx-auto text-green-500 mb-4"
                size={45}
              />

              <p className="font-semibold text-gray-700">
                Click to choose a leaf image
              </p>

              <p className="text-sm text-gray-500 mt-2">
                Select an image from your computer
              </p>

              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                onChange={handleImageChange}
                className="hidden"
              />

            </label>
          )}

          {/* Preview */}
          {preview && (
            <div className="mt-8">

              <div className="relative max-w-xl mx-auto">

                <img
                  src={preview}
                  alt="Selected leaf"
                  className="w-full max-h-96 object-contain rounded-xl border"
                />

                <button
                  onClick={removeImage}
                  className="absolute top-3 right-3 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                >
                  <X size={20} />
                </button>

              </div>

              <p className="text-center text-gray-600 mt-4">
                {selectedImage?.name}
              </p>

              <div className="flex justify-center mt-6">

                <button
                  onClick={handleDetect}
                  className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition"
                >
                  🔍 Detect Disease
                </button>

              </div>

            </div>
          )}

        </div>

        {/* Information Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="font-bold text-lg">
              📷 Clear Image
            </h3>

            <p className="text-gray-600 mt-2">
              Upload a clear image of the affected leaf.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="font-bold text-lg">
              🤖 AI Analysis
            </h3>

            <p className="text-gray-600 mt-2">
              Our AI model will analyze the uploaded image.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="font-bold text-lg">
              📊 Disease Result
            </h3>

            <p className="text-gray-600 mt-2">
              Get the disease name and useful information.
            </p>
          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;