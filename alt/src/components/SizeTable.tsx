import { storeConfig } from "@/config/store";
import type { Size } from "@/data/products";

export default function SizeTable({ sizes }: { sizes: Size[] }) {
  return (
    <>
      {storeConfig.sizeGuideIsSample && <p className="sample-note">Sample size chart — replace with final measurements. Do not rely on these numbers.</p>}
      <table className="size-table">
        <caption className="sr-only">Garment measurements in centimetres</caption>
        <thead><tr><th scope="col">Size</th><th scope="col">Chest</th><th scope="col">Length</th><th scope="col">Shoulder</th></tr></thead>
        <tbody>
          {sizes.map((s) => <tr key={s.value}><th scope="row">{s.label}</th><td>{s.chestCm ?? "—"}</td><td>{s.lengthCm ?? "—"}</td><td>{s.shoulderCm ?? "—"}</td></tr>)}
        </tbody>
      </table>
    </>
  );
}
