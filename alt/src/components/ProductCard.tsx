import Image from "next/image";
import Link from "next/link";
import QuickAdd from "@/components/QuickAdd";
import { formatPrice } from "@/config/store";
import { getColorway, type Product } from "@/data/products";

export default function ProductCard({ product, colorId, index }: { product: Product; colorId: string; index: number }) {
  const color = getColorway(product, colorId);
  const href = `/product/${product.slug}?color=${color.id}`;

  return (
    <article className={`collection-card collection-card-${(index % 3) + 1}`} >
      <div className="collection-product-image">
        <Link href={href} className="card-image-link" aria-label={`View ${product.name} in ${color.name}`}>
          <Image src={color.images[0]} alt="" fill sizes="(max-width: 550px) 100vw, (max-width: 900px) 50vw, 33vw" className="card-hoodie" style={{ filter: color.filter }} />
        </Link>
        <span className="card-corner overline">{product.styleCode}</span>
        {!color.photographed && <span className="card-preview">Digital colour preview</span>}
        <QuickAdd product={product} colorId={color.id} />
      </div>
      <div className="card-information">
        <div>
          <h3><Link href={href}>{product.name}</Link></h3>
          <p>{color.name} / {product.edition}</p>
          <p className="card-price">{formatPrice(product.priceInCents)}</p>
        </div>
      </div>
    </article>
  );
}
