import { Suspense } from "react";
import CommentsContent from "./CommentsContent";

export default function Page(props: any) {
  return (
    <Suspense fallback={<p>Загрузка...</p>}>
      <CommentsContent {...props} />
    </Suspense>
  );
}