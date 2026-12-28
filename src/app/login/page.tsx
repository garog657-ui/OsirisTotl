"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [key, setKey] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit() {
    setLoading(true);
    setErr("");
    try {
      const res = await fetch("https://yourtigranmodsankit.org/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key }),
      });
      const data = await res.json();
      if (data.success) {
        document.cookie = `tigran_key=${encodeURIComponent(key)}; path=/; max-age=86400`;
        router.push("/");
      } else {
        setErr(data.message || "Invalid key");
      }
    } catch (e) {
      setErr("Server error");
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-surface border border-gold/30 rounded p-6">
        <img src="/tigranpanelwebcam/tigranpanel.png" alt="TIGRAN PANEL" className="w-32 mx-auto mb-4" />
        <h1 className="text-gold text-2xl tracking-[0.3em] text-center">TIGRAN PANEL</h1>
        <p className="text-white/40 text-xs tracking-widest text-center mb-6">PRIVATE GLOBAL WEBCAM</p>
        <input
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="LICENSE KEY"
          className="w-full bg-black border border-white/20 rounded px-3 py-2 text-white text-sm mb-3"
        />
        {err && <div className="text-red-400 text-xs mb-3">{err}</div>}
        <button
          onClick={submit}
          disabled={loading}
          className="w-full bg-gold text-black font-bold py-2 rounded tracking-widest"
        >
          {loading ? "CHECKING..." : "ENTER"}
        </button>
      </div>
    </main>
  );
}
