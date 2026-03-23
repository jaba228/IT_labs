export default async function ProductContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div>
      <h1>Товар</h1>
      <p>ID: {id}</p>
    </div>
  );
}