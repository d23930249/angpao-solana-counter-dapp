"use client";
import { useState } from "react";
export function Connect() {
  const [pubKey, setPubKey] = useState<string | null>(null);
  async function connect() {
    const provider = (window as any).phantom?.solana ?? (window as any).solana;
    if (!provider) { alert("Install Phantom"); return; }
    const res = await provider.connect();
    setPubKey(res.publicKey.toString());
  }
  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-2">Wallet</h2>
      <button className="btn" onClick={connect}>Connect Phantom</button>
      {pubKey && <p className="text-emerald-400 text-xs font-mono mt-2 break-all">{pubKey}</p>}
    </div>
  );
}