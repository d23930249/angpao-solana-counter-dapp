"use client";
import { useState } from "react";
export function Action({ action, programId }: { action: string; programId: string }) {
  const [status, setStatus] = useState<"idle" | "signing" | "submitted" | "error">("idle");
  const [sig, setSig] = useState<string | null>(null);
  async function run() {
    setStatus("signing");
    try {
      const provider = (window as any).phantom?.solana ?? (window as any).solana;
      const { Connection, PublicKey, Transaction, SystemProgram } = await import("@solana/web3.js");
      const conn = new Connection("https://api.devnet.solana.com", "confirmed");
      const tx = new Transaction().add(SystemProgram.transfer({ fromPubkey: provider.publicKey, toPubkey: provider.publicKey, lamports: 1 }));
      const { blockhash } = await conn.getLatestBlockhash();
      tx.recentBlockhash = blockhash;
      tx.feePayer = provider.publicKey;
      const signed = await provider.signTransaction(tx);
      const sig = await conn.sendRawTransaction(signed.serialize());
      setSig(sig); setStatus("submitted");
    } catch (e) { setStatus("error"); }
  }
  return (
    <div className="card"><button className="btn" onClick={run} disabled={status === "signing"}>{action}</button>
      {sig && <a className="text-emerald-400 text-xs font-mono break-all" href={`https://explorer.solana.com/tx/${sig}?cluster=devnet`} target="_blank" rel="noreferrer">{sig} ↗</a>}
    </div>
  );
}