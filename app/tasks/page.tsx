import TaskList from "@/components/TaskList";
import { getTasks } from "@/lib/getTasks";

export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <div>
      <h1>Задачи</h1>
      <TaskList tasks={tasks} />
    </div>
  );
}