import { Icon, type IconName } from "@/components/ui/Icon";
import type { CatalogProduct } from "@/lib/products";

export function ProductIcon({
  product,
  className,
}: {
  product: Pick<CatalogProduct, "icon" | "iconUrl">;
  className: string;
}) {
  if (product.iconUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={product.iconUrl} alt="" className={`${className} object-contain`} />;
  }

  return <Icon name={product.icon as IconName} className={className} />;
}
