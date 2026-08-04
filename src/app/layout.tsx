import "./globals.css";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="min-h-screen"><main className="max-w-2xl mx-auto p-6">
    <header className="mb-6"><h1 className="text-3xl font-bold">Angpao Solana Counter Dapp</h1><p className="text-slate-400">Solana Anchor dApp · devnet</p><p className="text-slate-500 text-sm">Built by Dat Quoc Tran</p></header>{children}</main></body></html>;
}