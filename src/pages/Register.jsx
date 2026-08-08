import { Link, useNavigate } from "react-router-dom";
import { Leaf, User, Mail, Lock } from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    // Temporary registration
    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <div className="text-center mb-8">

          <div className="mx-auto w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center">
            <Leaf className="text-white" size={28} />
          </div>

          <h1 className="text-3xl font-bold mt-4">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Join LeafLens AI
          </p>

        </div>

        <form onSubmit={handleRegister} className="space-y-4">

          <div>
            <label className="block font-medium mb-2">
              Name
            </label>

            <div className="relative">
              <User
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />

              <input
                type="text"
                placeholder="Enter your name"
                required
                className="w-full border rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-2">
              Email
            </label>

            <div className="relative">
              <Mail
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />

              <input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full border rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-2">
              Password
            </label>

            <div className="relative">
              <Lock
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />

              <input
                type="password"
                placeholder="Create a password"
                required
                className="w-full border rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-600 font-semibold"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;