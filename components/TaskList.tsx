import TaskCard from "./TaskCard";

export default function TaskList({ tasks }: any) {
  return (
    <div>
      {tasks.map((task: any) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}