import type { Metadata } from "next";
import { storeConfig } from "@/config/store";

export const metadata: Metadata = { title: "Support — Floating Garment®", description: "Shipping, returns, care and common questions." };

const SECTIONS = [
  ["shipping", "Shipping", "This is a concept storefront. No orders can be placed or shipped yet."],
  ["returns", "Returns", "A returns policy will be published before sales open."],
  ["care", "Care", "Care instructions will follow once the fabric specification is final."],
  ["faq", "Can I buy the Orbit Hoodie?", "Not yet. You can build a bag to try the experience, but checkout is switched off."],
];

export default function SupportPage() {
  return (
    <main className="section-container prose">
      <h1 className="page-title" data-split="chars">Support</h1>
      {SECTIONS.map(([id, title, text]) => <section key={id} id={id} data-stagger><h2>{title}</h2><p>{text}</p></section>)}
      {storeConfig.supportEmail && <p>Contact: <a href={`mailto:${storeConfig.supportEmail}`}>{storeConfig.supportEmail}</a></p>}
    </main>
  );
}
