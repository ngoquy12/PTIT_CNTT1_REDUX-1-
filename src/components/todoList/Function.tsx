import { Button, Form, Input, Modal, Radio, Select } from "antd";
import { useState } from "react";
import type { Task } from "../../interfaces/task.interface";
import { useAppDispatch } from "../../hooks/useRedux";

export default function Function() {
  const dispatch = useAppDispatch();
  const [isShowModal, setIsShowModal] = useState<boolean>(false);

  // Hàm mở modal
  const handleShowModal = () => {
    setIsShowModal(true);
  };

  // Hàm mở modal
  const handleHiddenModal = () => {
    setIsShowModal(false);
  };

  // Hàm submit form
  const handleSubmit = (value: Task) => {
    const newTask: Task = {
      id: Math.ceil(Math.random() * 10000),
      status: false,
      ...value,
    };

    dispatch({
      type: "ADD",
      payload: newTask,
    });

    // Tắt modal
    handleHiddenModal();
  };
  return (
    <>
      {/* Modal thêm / cập nhật công việc */}
      <Modal
        destroyOnHidden
        onCancel={handleHiddenModal}
        footer={null}
        open={isShowModal}
        title={
          <h3 className="text-[20px] font-semibold">Thêm mới công việc</h3>
        }
      >
        <Form
          onFinish={handleSubmit}
          layout="vertical"
          initialValues={{ level: 1 }}
        >
          <Form.Item<Task>
            name="name"
            label="Tên công việc"
            rules={[
              {
                required: true,
                message: "Tên công việc không được để trống",
              },
            ]}
          >
            <Input autoFocus />
          </Form.Item>
          <Form.Item<Task> name="level" label="Cấp độ">
            <Radio.Group defaultValue={1}>
              <Radio value={0}>Khẩn cấp</Radio>
              <Radio value={1}>Quan trọng</Radio>
              <Radio value={2}>Bình thường</Radio>
              <Radio value={3}>Không quan trọng</Radio>
            </Radio.Group>
          </Form.Item>

          <Form.Item>
            <div className="flex justify-end gap-2">
              <Button onClick={handleHiddenModal} htmlType="button">
                Hủy
              </Button>
              <Button type="primary" htmlType="submit">
                Thêm
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Modal>

      <div className="flex justify-end items-center gap-4 my-4">
        <Select
          placeholder="Lọc công việc theo cấp độ"
          options={[
            {
              label: "Khẩn cấp",
              value: 0,
            },
            {
              label: "Quan trọng",
              value: 1,
            },
            {
              label: "Bình thường",
              value: 2,
            },
            {
              label: "Không quan trọng",
              value: 3,
            },
          ]}
        />
        <Button onClick={handleShowModal} type="primary">
          Thêm công việc
        </Button>
      </div>
    </>
  );
}
