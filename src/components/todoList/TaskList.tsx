import { useAppSelector } from "../../hooks/useRedux";
import TaskItem from "./TaskItem";

export default function TaskList() {
  // Gọi dữ liệu từ store
  const { task: taskList } = useAppSelector((store) => store);
  return (
    <div className="flex flex-col gap-4">
      {taskList.map((task) => (
        <TaskItem task={task} key={task.id} />
      ))}
    </div>
  );
}
