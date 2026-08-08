import { Link } from "react-router-dom";
import { Leaf, Brain, Camera, ShieldCheck, ArrowLeft } from "lucide-react";

function About() {
  return (
    <div className="min-h-screen bg-green-50">

      {/* Header */}
      <section className="bg-green-700 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <Leaf className="mx-auto mb-5" size={55} />

          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            About LeafLens AI
          </h1>

          <p className="text-lg text-green-100 max-w-2xl mx-auto">
            An AI-powered plant leaf disease detection system
            designed to help identify possible plant diseases
            from leaf images.
          </p>

        </div>
      </section>

      {/* Project Objective */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-green-600 font-semibold mb-2">
              OUR PROJECT
            </p>

            <h2 className="text-3xl font-bold mb-5">
              Helping Identify Plant Diseases Using AI
            </h2>

            <p className="text-gray-600 leading-7 mb-4">
              LeafLens AI allows users to upload an image of a
              plant leaf and receive an AI-based prediction of
              a possible disease.
            </p>

            <p className="text-gray-600 leading-7">
              The system combines a React frontend, Node.js
              backend, database storage, and a Python-based
              machine learning service.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <Leaf className="text-green-600 mb-5" size={45} />

            <h3 className="text-2xl font-bold mb-3">
              Our Goal
            </h3>

            <p className="text-gray-600 leading-7">
              To provide a simple platform where users can
              analyze plant leaf images and learn about
              possible diseases, symptoms, prevention, and
              treatment information.
            </p>
          </div>

        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-white px-6">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-green-600 font-semibold">
              TECHNOLOGY
            </p>

            <h2 className="text-3xl font-bold">
              How LeafLens AI Works
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <InfoCard
              icon={<Camera />}
              title="1. Upload Image"
              text="The user uploads a clear image of a plant leaf."
            />

            <InfoCard
              icon={<Brain />}
              title="2. AI Analysis"
              text="The image is sent to the AI model for analysis."
            />

            <InfoCard
              icon={<ShieldCheck />}
              title="3. Get Information"
              text="The system displays the predicted disease and useful information."
            />

          </div>

        </div>

      </section>

      {/* Technologies */}
      <section className="py-16 px-6">

        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-3xl font-bold mb-10">
            Technologies Used
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

            <Tech name="React.js" />
            <Tech name="Node.js" />
            <Tech name="MongoDB" />
            <Tech name="Python" />
            <Tech name="FastAPI" />
            <Tech name="TensorFlow" />
            <Tech name="Tailwind CSS" />
            <Tech name="Express.js" />

          </div>

        </div>

      </section>

      {/* Back */}
      <div className="text-center pb-16">

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>

      </div>

    </div>
  );
}

function InfoCard({ icon, title, text }) {
  return (
    <div className="bg-green-50 p-7 rounded-2xl text-center">

      <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center bg-green-600 text-white rounded-xl">
        {icon}
      </div>

      <h3 className="text-xl font-bold mb-3">
        {title}
      </h3>

      <p className="text-gray-600 leading-6">
        {text}
      </p>

    </div>
  );
}

function Tech({ name }) {
  return (
    <div className="bg-white border border-green-100 rounded-xl p-4 font-semibold text-green-700 shadow-sm">
      {name}
    </div>
  );
}

export default About;