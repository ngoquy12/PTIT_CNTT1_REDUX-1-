import { Button } from "antd";
import { useAppSelector } from "../../hooks/useRedux";
import { useMemo } from "react";

export default function Footer() {
  const { task } = useAppSelector((store) => store);

  const countTaskCompleted = useMemo(() => {
    return task.filter((task) => task.status).length;
  }, [task]);
  return (
    <>
      <div className="flex justify-between items-center mt-4">
        {countTaskCompleted === task.length ? (
          <>☑️ Tất cả công việc đã hoàn thành</>
        ) : (
          <div>
            Số công việc hoàn thành:{" "}
            <span className="font-semibold">{countTaskCompleted}</span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <Button type="primary">Hoàn thành tất cả</Button>
          <Button danger>Xóa tất cả</Button>
        </div>
      </div>
    </>
  );
}
