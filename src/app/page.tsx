import { Connect } from "./components/Connect";
import { Action } from "./components/Action";
export default function Home() {
  const programId = process.env.NEXT_PUBLIC_PROGRAM_ID ?? "PLACEHOLDER11";
  return (<><Connect /><div className="grid md:grid-cols-2 gap-4"><Action action="transfer" programId={programId} /></div></>);
}