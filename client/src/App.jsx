import { useEffect, useState } from "react";
import api from "./api.js";

export default function App() {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get("/auth/me")
      .then(({ data }) => setUser(data.user))
      .catch((error) => {
        if (error.response?.status !== 401) {
          setMessage(error.response?.data?.message || "Could not connect to the API.");
        }
      })
      .finally(() => setLoading(false));
  }, []);

  function updateForm(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    setSubmitting(true);
    try {
      const { data } = await api.post(`/auth/${mode}`, form);
      setUser(data.user);
      setForm({ name: "", email: "", password: "" });
    } catch (error) {
      setMessage(error.response?.data?.message || "Request failed. Check that the API is running.");
    } finally {
      setSubmitting(false);
    }
  }

  async function logout() {
    setMessage("");
    try {
      await api.post("/auth/logout");
      setUser(null);
      setMode("login");
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not log out.");
    }
  }

  if (loading) {
    return <main className="card"><p>Checking your session...</p></main>;
  }

  return (
    <main className="card">
      <p className="eyebrow">MERN STARTER</p>
      <h1>{user ? `Welcome, ${user.name}` : mode === "login" ? "Sign in" : "Create account"}</h1>
      <p className="subtitle">
        {user ? user.email : "A simple starting point for your application."}
      </p>

      {message && <p className="message" role="alert">{message}</p>}

      {user ? (
        <button className="primary" onClick={logout}>Sign out</button>
      ) : (
        <>
          <form onSubmit={submit}>
            {mode === "register" && (
              <label>
                Name
                <input name="name" autoComplete="name" value={form.name} onChange={updateForm} required maxLength={80} />
              </label>
            )}
            <label>
              Email
              <input name="email" type="email" autoComplete="email" value={form.email} onChange={updateForm} required />
            </label>
            <label>
              Password
              <input
                name="password"
                type="password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                value={form.password}
                onChange={updateForm}
                minLength={8}
                required
              />
              {mode === "register" && <span className="hint">Use at least 8 characters.</span>}
            </label>
            <button className="primary" type="submit" disabled={submitting}>
              {submitting ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
            </button>
          </form>
          <button
            className="link"
            onClick={() => {
              setMode((current) => current === "login" ? "register" : "login");
              setMessage("");
            }}
          >
            {mode === "login" ? "New here? Create an account" : "Already have an account? Sign in"}
          </button>
        </>
      )}
    </main>
  );
}
