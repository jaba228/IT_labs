import { Suspense } from "react";
import PostContent from "./PostContent";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );
  const post = await res.json();

  return {
    title: post.title,
    description: post.body,
  };
}

export default function Page(props: any) {
  return (
    <Suspense fallback={<p>Загрузка...</p>}>
      <PostContent {...props} />
    </Suspense>
  );
}