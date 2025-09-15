"use client";
import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup() {
    setLoading(true);
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
    else alert("check your email for confirmation link!");
    setLoading(false);
  }

  async function handleLogin() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert(error.message);
    else alert("logged in!");
    setLoading(false);
  }

  return (
    <div className="flex flex-col gap-2">
      <input
        type="email"
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2"
      />
      <input
        type="password"
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2"
      />
      <button disabled={loading} onClick={handleSignup} className="bg-blue-500 text-white p-2 rounded">
        Sign Up
      </button>
      <button disabled={loading} onClick={handleLogin} className="bg-green-500 text-white p-2 rounded">
        Log In
      </button>
    </div>
  );
}
