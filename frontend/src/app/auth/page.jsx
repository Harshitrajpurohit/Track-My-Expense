// app/auth/page.jsx
"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useState } from "react";
import { useAuth } from "../_context/AuthProvider";

export default function AuthPage() {


  const router = useRouter()
  const [isLogin, setIsLogin] = useState(true);

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginErrors, setLoginErrors] = useState({});

  // Signup form state
  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupErrors, setSignupErrors] = useState({});


  const { authenticated, authloading, setAuthenticated } = useAuth();

  useEffect(() => {
    if (!authloading && authenticated) {
      router.push('/')
    }
  }, [authenticated, authloading, router])

  if (authloading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-gray-500 text-sm">Validating loged in or not.</span>
      </div>
    )
  }



  const validateLogin = () => {
    const errors = {};
    if (!loginEmail.trim()) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(loginEmail)) errors.email = "Invalid email";
    if (!loginPassword) errors.password = "Password is required";
    else if (loginPassword.length < 6) errors.password = "Password must be at least 6 characters";
    setLoginErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateSignup = () => {
    const errors = {};
    if (!signupUsername.trim()) errors.username = "Username is required";
    else if (signupUsername.length < 3) errors.username = "Username must be at least 3 characters";
    if (!signupEmail.trim()) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(signupEmail)) errors.email = "Invalid email";
    if (!signupPassword) errors.password = "Password is required";
    else if (signupPassword.length < 6) errors.password = "Password must be at least 6 characters";
    setSignupErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (validateLogin()) {
      console.log("Login:", { email: loginEmail, password: loginPassword });
      // TODO: Call your API → fetch('/api/auth/login', ...)

      const res = await fetch("http://localhost:8080/auth/login", {
        method: 'POST',
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include',
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      })

      if (res.ok) {
        setAuthenticated(true);
        router.push("/")
        alert("Login successful! (Check console)");
      } else {
        const data = await res.json();
        console.log(data.message || "no message");
        alert(data.message || "error occured while login");
      }

    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (validateSignup()) {
      console.log("Signup:", {
        username: signupUsername,
        email: signupEmail,
        password: signupPassword,
      });
      // TODO: Call your API → fetch('/api/auth/signup', ...)

      const res = await fetch("http://localhost:8080/auth/signup", {
        method: 'POST',
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include',
        body: JSON.stringify({
          username: signupUsername,
          email: signupEmail,
          password: signupPassword,
        })
      })
      const data = await res.json();
      if (res.ok) {
        alert("Account created, please login");
      } else {

        console.log(data.message);
        alert("error occured while signup");
      }

    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-4 text-lg font-medium transition-colors ${isLogin
                  ? "text-indigo-600 border-b-4 border-indigo-600"
                  : "text-gray-500 hover:text-gray-700"
                }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-4 text-lg font-medium transition-colors ${!isLogin
                  ? "text-purple-600 border-b-4 border-purple-600"
                  : "text-gray-500 hover:text-gray-700"
                }`}
            >
              Sign Up
            </button>
          </div>

          {/* Forms */}
          <div className="p-8">
            {/* Login Form */}
            {isLogin ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full text-gray-800 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  {loginErrors.email && (
                    <p className="mt-1 text-sm text-red-600">{loginErrors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full text-gray-800 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  {loginErrors.password && (
                    <p className="mt-1 text-sm text-red-600">{loginErrors.password}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 text-lg font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
                >
                  Login
                </button>
                <button
                  onClick={() => window.location.href = "http://localhost:8080/oauth2/authorization/google"}
                  className="flex items-center justify-center w-full border border-gray-300 dark:border-gray-600 p-3 rounded hover:bg-gray-100 dark:hover:bg-gray-700 mb-3"
                >
                  {/* <FcGoogle size={24} className="mr-2"/>  */}
                  Login with Google
                </button>
              </form>

            ) : (
              /* Signup Form */
              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    value={signupUsername}
                    onChange={(e) => setSignupUsername(e.target.value)}
                    placeholder="johndoe"
                    className="w-full text-gray-800 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  {signupErrors.username && (
                    <p className="mt-1 text-sm text-red-600">{signupErrors.username}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full text-gray-800 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  {signupErrors.email && (
                    <p className="mt-1 text-sm text-red-600">{signupErrors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full text-gray-800 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  {signupErrors.password && (
                    <p className="mt-1 text-sm text-red-600">{signupErrors.password}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 text-lg font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition"
                >
                  Create Account
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-8">
          Track your expenses & income • Build better financial habits
        </p>
      </div>
    </div>
  );
}