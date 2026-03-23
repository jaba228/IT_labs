import { cacheLife } from "next/cache";

export async function getTasks() {
  "use cache";

  cacheLife("minutes");

  const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=10", {next: { revalidate: 60 } });
  return res.json();
}