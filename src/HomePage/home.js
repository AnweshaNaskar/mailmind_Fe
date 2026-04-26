import React, { useState } from "react";

const LandingPage = (onSuccess ) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = async () => {
    try {
      const url = isLogin
        ? "http://127.0.0.1:5000/login"
        : "http://127.0.0.1:5000/register";

      const payload = isLogin
        ? { email, password }
        : { full_name: fullName, email, password };

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const text = await res.text();
      console.log("RAW RESPONSE:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Invalid JSON response");
      }
if (res.ok) {
  alert(isLogin ? "Login successful" : "Signup successful");

  if (isLogin) {
    if (typeof onSuccess === "function") {
      onSuccess();
    } else {
      console.error("onSuccess is not a function", onSuccess);
    }
  }
}else {
        alert(data.message || data.error || "Request failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white font-sans flex flex-col">
      
      {/* NAV */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="text-2xl font-bold italic">
          MAILMIND<span className="text-cyan-400">.</span>
        </div>
      </nav>

      {/* MAIN */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center px-6 lg:px-24 py-12 gap-16">

        {/* LEFT */}
        <div className="lg:w-1/2 text-center lg:text-left space-y-6">
          <h1 className="text-5xl lg:text-7xl font-extrabold">
             Communication Intelligence<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Platform.
            </span>
          </h1>
        </div>

        {/* RIGHT AUTH BOX */}
        <div className="w-[400px] backdrop-blur-xl bg-white/10 p-8 rounded-3xl border border-white/20 shadow-2xl">

          {/* Toggle */}
          <div className="flex mb-6 bg-black/20 rounded-xl p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-lg text-sm ${
                isLogin ? "bg-cyan-500 text-white" : "text-gray-400"
              }`}
            >
              Login
            </button>

            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-lg text-sm ${
                !isLogin ? "bg-cyan-500 text-white" : "text-gray-400"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* FORM */}
          <div className="space-y-4">

            {!isLogin && (
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
                onChange={(e) => setFullName(e.target.value)}
              />
            )}

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              onClick={handleAuth}
              className="w-full bg-white text-indigo-950 font-bold py-3 rounded-xl hover:bg-cyan-400 hover:text-white transition"
            >
              {isLogin ? "Login" : "Create Account"}
            </button>
          </div>

          <p className="text-center text-xs text-gray-500 mt-6">
            By continuing, you agree to our Terms of Service.
          </p>
        </div>
      </main>

      <footer className="p-8 text-center text-gray-600 text-sm">
        &copy; 2026 MailMind Systems Inc.
      </footer>
    </div>
  );
};

export default LandingPage;