import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authServices";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate(); 

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!email || !password) {
    alert("⚠️ Please fill all fields!");
    return;
  }

  try {
    const response = await loginUser({
      email,
      password,
    });
    console.log(response.data);

    // Save token
    localStorage.setItem("token", response.data.token);

    // Save user info
    localStorage.setItem(
      "user",
      JSON.stringify(response.data.user)
    );

    alert("🎉 Login Successful!");
    navigate("/home");

    console.log(response.data);

    // Later:
    // navigate("/home");

  } catch (error) {
    console.log(error);
console.log(error.response);
console.log(error.response?.data);
    alert(
      error.response?.data?.message ||
      "Login Failed"
    );
  }
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 px-4">
      
      <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8">

        {/* Logo and Heading */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">
            Connectify
          </h1>

          <p className="text-gray-300">
            Connect. Share. Inspire.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-gray-200 mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/10 border border-gray-500 text-white placeholder-gray-400 outline-none focus:border-purple-400 transition"
            />
          </div>

          <div>
  <label className="block text-gray-200 mb-2">
    Password
  </label>

  <div className="relative">

    <input
      type={showPassword ? "text" : "password"}
      placeholder="Enter your password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      className="w-full p-3 rounded-xl bg-white/10 border border-gray-500 text-white placeholder-gray-400 outline-none focus:border-purple-400 transition"
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white"
    >
      {showPassword ? "🙈" : "👁️"}
    </button>

  </div>
  <div className="flex justify-between items-center text-sm text-gray-300">
  <label className="flex items-center gap-2 cursor-pointer">
    <input
      type="checkbox"
      className="accent-purple-500"
    />
    Remember Me
  </label>

  <a
    href="#"
    className="text-purple-400 hover:text-purple-300 transition"
  >
    Forgot Password?
  </a>
</div>
</div>

          <button
          type = "submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:scale-105 transition duration-300"
          >
            Login
          </button>
          <div className="mt-5">
  <button
    className="w-full py-3 rounded-xl border border-gray-500 text-white hover:bg-white/10 transition duration-300"
  >
    Continue with Google
  </button>
</div>

        </form>

        {/* Footer */}
        <p className="text-center text-gray-300 mt-6">
          Don't have an account?{" "}
          <span className="text-purple-400 cursor-pointer hover:underline">
            Sign Up
          </span>
        </p>

      </div>

    </div>
  );
}

export default Login;