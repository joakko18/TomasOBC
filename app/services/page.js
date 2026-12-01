import Link from "next/link";import {Page} from "../../components/Site";
export const metadata = {
  title: "OBC, Hand-Carry & Urgent Courier",
  description: "On-board courier (OBC), hand-carry and urgent international shipments from Barcelona, including first and last mile, with personal custody throughout.",
  alternates: { canonical: "/services" },
};
const s=[["OBC assignments","Accompanying shipments on commercial flights, handling check-in, customs and handover."],["Urgent international shipments","Fast-turnaround movement when deadlines cannot slip."],["Hand-carry services","Personal custody of documents, parts or sensitive items."],["First & last-mile support","Local first- and last-mile transportation support available across Barcelona and surrounding areas, with plans to expand regional coverage."]];
export default function Services(){return(<Page title="Services" lead="Focused, personally delivered time-critical logistics."><div className="grid">{s.map(([t,d])=><div className="card" key={t}><h3>{t}</h3><p className="mut">{d}</p></div>)}</div><p style={{marginTop:32}}><Link className="btn" href="/contact">Request assistance</Link></p></Page>)}
