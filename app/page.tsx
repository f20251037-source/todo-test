"use client";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

// ---------- auth form ----------
function AuthForm({
  onLogin,
  onSignup,
}: {
  onLogin: (email: string, password: string) => void;
  onSignup: (email: string, password: string) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="p-4 flex flex-col gap-2 max-w-sm mx-auto">
      <h1 className="text-xl font-bold">Login / Signup</h1>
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
      <button
        onClick={() => onLogin(email, password)}
        className="bg-green-500 text-white p-2 rounded"
      >
        Log In
      </button>
      <button
        onClick={() => onSignup(email, password)}
        className="bg-blue-500 text-white p-2 rounded"
      >
        Sign Up
      </button>
    </div>
  );
}

// ---------- main ----------
export default function Home() {
  const [session, setSession] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  async function loadTasks() {
    if (!session?.user) return;
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("id", { ascending: true });
    if (error) console.error(error.message);
    else setTasks(data);
  }

  useEffect(() => {
    loadTasks();
  }, [session]);

  async function addTask() {
    if (!title.trim() || !session?.user) return;
    const { error } = await supabase.from("tasks").insert([
      {
        title,
        user_id: session.user.id,
      },
    ]);
    if (error) console.error(error.message);
    setTitle("");
    loadTasks();
  }

  async function toggleTask(id: number, done: boolean) {
    const { error } = await supabase
      .from("tasks")
      .update({ done: !done })
      .eq("id", id);
    if (error) console.error(error.message);
    loadTasks();
  }

  async function signUp(email: string, password: string) {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
    else alert("check your email for confirmation link!");
  }

  async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert(error.message);
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  if (!session) {
    return <AuthForm onLogin={signIn} onSignup={signUp} />;
  }

  return (
    <div className="p-4 max-w-md mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">My Tasks</h1>
        <button onClick={signOut} className="bg-red-500 text-white p-2 rounded">
          Log Out
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="new task"
          className="border p-2 flex-1"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white p-2 rounded"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {tasks.map((t) => (
          <li
            key={t.id}
            className="flex items-center justify-between border p-2 rounded"
          >
            <span
              onClick={() => toggleTask(t.id, t.done)}
              className={`cursor-pointer ${
                t.done ? "line-through text-gray-500" : ""
              }`}
            >
              {t.title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
