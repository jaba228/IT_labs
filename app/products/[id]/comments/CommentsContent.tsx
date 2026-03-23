export default async function CommentsContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div>
      <h1>Комментарии</h1>
      <p>Комментарии для товара {id}</p>
    </div>
  );
}