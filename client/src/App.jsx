import React, { useEffect, useState } from "react";
import Login from "./pages/Login";
import Home from "./pages/Home";

const API = import.meta.env.VITE_API_URL;

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`${API}/api/me`, { credentials: "include" })
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) setUser(d.user);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {user ? <Home user={user} setUser={setUser} /> : <Login />}
    </div>
  );
}
