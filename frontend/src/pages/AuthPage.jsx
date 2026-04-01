
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function AuthPage() {
  const { currentUser, login, register, logout, switchRole } = useAuth();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (event) => {
    event.preventDefault();

    if (mode === "login") {
      login({ email: email || "amara@example.com", password: password || "demo123" });
      return;
    }

    register({ name: name || "New User", email: email || "new@example.com" });
  };

  return (
    <main className="min-h-[calc(100vh-82px)] bg-white">
      <div className="grid min-h-[calc(100vh-82px)] md:grid-cols-2">
        <section className="relative hidden overflow-hidden bg-gradient-to-t from-kinetic-800/70 to-transparent p-12 md:flex md:items-end">
          <img
            alt="Food background"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80"
          />
          <div className="max-w-md rounded-[24px] bg-white/70 p-8 backdrop-blur-xl">            <span className="mb-6 flex h-20 w-[220px] items-center justify-center">
              <img
                alt="KaemaHub logo"
                className="h-full w-full object-contain"
                src="/de2fb4a7-4449-4dc1-a28d-2ea2f3dcda48.png"
              />
            </span>
            <p className="mt-3 leading-7 text-stone-700">Where culinary art meets lightning speed.</p>
          </div>
        </section>

        <section className="flex items-center justify-center px-8 py-12 md:px-24">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-extrabold text-stone-950">
              {mode === "login" ? "Welcome Back" : "Join The Feast"}
            </h2>
            <p className="mt-2 text-sm text-stone-500">
              Current user: {currentUser ? `${currentUser.name} (${currentUser.role})` : "Guest"}
            </p>

            <div className="mt-8 flex border-b border-stone-200">
              <button
                className={`flex-1 pb-4 text-sm font-bold uppercase tracking-[0.22em] ${mode === "login" ? "border-b-2 border-kinetic-800 text-kinetic-800" : "text-stone-400"}`}
                onClick={() => setMode("login")}
                type="button"
              >
                Login
              </button>
              <button
                className={`flex-1 pb-4 text-sm font-bold uppercase tracking-[0.22em] ${mode === "register" ? "border-b-2 border-kinetic-800 text-kinetic-800" : "text-stone-400"}`}
                onClick={() => setMode("register")}
                type="button"
              >
                Sign Up
              </button>
            </div>

            <form className="mt-8 space-y-4" onSubmit={submit}>
              {mode === "register" && (
                <input
                  className="w-full rounded-[18px] bg-stone-200 px-5 py-4 outline-none"
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Full name"
                  value={name}
                />
              )}
              <input
                className="w-full rounded-[18px] bg-stone-200 px-5 py-4 outline-none"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Email address"
                value={email}
              />

              <input
                className="w-full rounded-[18px] bg-stone-200 px-5 py-4 outline-none"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
                type="password"
                value={password}
              />

              <button
                className="w-full rounded-[18px] bg-kinetic-800 py-4 text-lg font-bold text-white"
                type="submit"
              >
                {mode === "login" ? "Login" : "Create Account"}
              </button>
            </form>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                className="rounded-[18px] bg-amber-100 px-4 py-3 text-sm font-bold text-amber-900"
                onClick={switchRole}
                type="button"
              >
                Toggle Role
              </button>
              <button
                className="rounded-[18px] border border-stone-300 px-4 py-3 text-sm font-bold text-stone-700"
                onClick={logout}
                type="button"
              >
                Logout
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default AuthPage;


