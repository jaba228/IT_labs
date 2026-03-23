import { Suspense } from "react";
import ProductContent from "./ProductContent";

export default function Page(props: any) {
  return (
    <Suspense fallback={<p>Загрузка...</p>}>
      <ProductContent {...props} />
    </Suspense>
  );
}