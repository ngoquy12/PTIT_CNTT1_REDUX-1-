import { Checkbox, Tag } from "antd";
import type { Task } from "../../interfaces/task.interface";
import { useAppDispatch } from "../../hooks/useRedux";

type TaskItemTypes = {
  task?: Task;
};

export default function TaskItem({ task }: TaskItemTypes) {
  const dispatch = useAppDispatch();

  const handleDelete = (id: number) => {
    dispatch({
      type: "DELETE",
      payload: { id },
    });
  };
  return (
    <>
      <div className="flex items-center justify-between border rounded-lg shadow-sm border-gray-300 px-4 py-2">
        <div className="flex items-center gap-2">
          <Checkbox checked={task?.status} />
          <span>{task?.name}</span>
          {task?.level === 0 ? (
            <Tag color="red">Khẩn cấp</Tag>
          ) : task?.level === 1 ? (
            <Tag color="orange">Quan trọng</Tag>
          ) : task?.level === 2 ? (
            <Tag color="blue">Bình thường</Tag>
          ) : task?.level === 3 ? (
            <Tag color="cyan-inverse">Không quan trọng</Tag>
          ) : (
            <Tag color="default">Cấp độ không phù hợp</Tag>
          )}
        </div>
        <div>
          <Tag color="orange">Sửa</Tag>
          <Tag onClick={() => handleDelete(task?.id || 0)} color="red">
            Xóa
          </Tag>
        </div>
      </div>
    </>
  );
}
