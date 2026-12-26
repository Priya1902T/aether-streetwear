import TexturedBand from "@/components/effects/TexturedBand";
import Exhibition from "@/components/home/Exhibition";
import Gallery from "@/components/home/Gallery";
import Philosophy from "@/components/home/Philosophy";

const INFO = [
  ["01", "Weight", "A relaxed drape that is made to move with you."],
  ["02", "Structure", "A roomy hood, dropped shoulder and clean sleeve piping."],
  ["03", "Care", "Full care guidance will arrive with final fabric specifications."],
];

export default function HomePage() {
  return (
    <main className="home">
      <Exhibition />
      <Gallery />
      <Philosophy />
      <section className="info" id="fabric" aria-labelledby="info-title">
        <TexturedBand preset="linen">
          <div className="section-container">
            <p className="overline">Fabric &amp; craft</p>
            <h2 id="info-title" data-split>What goes <em>into it.</em></h2>
            <div className="info-grid">
              {INFO.map(([number, title, text], i) => (
                <article key={title} data-drift={(i - 1) * 3}>
                  <span className="info-rule" data-rule aria-hidden="true" />
                  <div data-stagger><p className="info-number">{number}</p><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </TexturedBand>
      </section>
    </main>
  );
}
