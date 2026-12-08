import { ProductDetail } from "@/src/modules/products/ProductDetail";
import { ProductDialog } from "@/src/modules/products/ProductDialog";
import {
  productMetadata,
  resolveProduct,
  type ProductRouteProps,
} from "@/src/modules/products/product-route";

export const generateMetadata = productMetadata;

export default async function ProductModalPage(props: ProductRouteProps) {
  const product = await resolveProduct(props);
  return (
    <ProductDialog name={product.name}>
      <ProductDetail product={product} />
    </ProductDialog>
  );
}
