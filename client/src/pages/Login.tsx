import { useState } from "react";
import { login } from "../services/auth.service";

const Login = () => {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      await login(username);
      window.location.href = "/";
    } catch {
      setError("Invalid login");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="w-96 p-6 shadow rounded">
        <h2 className="text-xl font-semibold mb-4">Login</h2>

        <input
          className="w-full border p-2 mb-3"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {error && <p className="text-red-500">{error}</p>}

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
