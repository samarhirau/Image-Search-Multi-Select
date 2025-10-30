import React, { useEffect, useState } from "react";
import ImageGrid from "../shared/ImageGrid";

const API = import.meta.env.VITE_API_URL;

export default function Home({ user, setUser }) {
  const [term, setTerm] = useState("");
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [top, setTop] = useState([]);
  const [history, setHistory] = useState([]);
  const [selected, setSelected] = useState([]);

  const fetchTopAndHistory = async () => {
    const [t, h] = await Promise.all([
      fetch(`${API}/api/top-searches`, { credentials: "include" }).then(r => r.json()),
      fetch(`${API}/api/history`, { credentials: "include" }).then(r => r.json())
    ]);
    if (t.ok) setTop(t.top);
    if (h.ok) setHistory(h.history);
  };

  useEffect(() => { fetchTopAndHistory(); }, []);

  const doSearch = async (e) => {
    e?.preventDefault();
    if (!term) return;
    const res = await fetch(`${API}/api/search`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ term })
    });
    const data = await res.json();
    if (data.ok) {
      setResults(data.results);
      setTotal(data.total);
      setSelected([]);
      fetchTopAndHistory();
    }
  };

  const logout = async () => {
    await fetch(`${API}/auth/logout`, { credentials: "include" });
    setUser(null);
    window.location.reload();
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Image Search</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600">Hi, {user.name.split(" ")[0]}</span>
          <button onClick={logout} className="bg-gray-800 text-white px-3 py-2 rounded-lg hover:bg-gray-900 transition">Logout</button>
        </div>
      </header>

      <section className="bg-white rounded-xl shadow p-4 mb-6">
        <h2 className="font-semibold mb-2 text-gray-700">🔥 Top Searches</h2>
        <div className="flex flex-wrap gap-2">
          {top.map((t, i) => (
            <button
              key={i}
              className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition"
              onClick={() => {
                setTerm(t.term);
                setTimeout(() => doSearch(), 100);
              }}
            >
              {t.term} ({t.count})
            </button>
          ))}
        </div>
      </section>

      <form onSubmit={doSearch} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Search images..."
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700 transition">Search</button>
      </form>

      <div className="flex justify-between items-center text-gray-600 text-sm mb-4">
        {total !== 0 && <p>You searched for <span className="font-semibold">"{term}"</span> — {total} results</p>}
        <p>Selected: <span className="font-semibold">{selected.length}</span> images</p>
      </div>

      <ImageGrid images={results} selected={selected} setSelected={setSelected} />

      <section className="mt-8 bg-white rounded-xl shadow p-4">
        <h2 className="font-semibold text-gray-700 mb-3">🕓 Your Search History</h2>
        <ul className="divide-y divide-gray-200 text-sm text-gray-600 max-h-64 overflow-y-auto">
          {history.map((h) => (
            <li key={h._id} className="py-2">
              {h.term} <span className="text-gray-400">({new Date(h.timestamp).toLocaleString()})</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
