import { useAppSelector } from "../hooks/useRedux";

export default function Profile() {
  const { listUser } = useAppSelector((store) => store);
  return (
    <table>
      <tr>
        <td>Id</td>
        <td>Tên</td>
        <td>Giới tính</td>
        <td>Ngày sinh</td>
        <td>Địa chỉ</td>
        <td>Chức năng</td>
      </tr>
      {listUser.map((user) => (
        <>
          <tr>
            <td>{user.id}</td>
            <td>{user.username}</td>
            <td>{user.gender}</td>
            <td>{user.dateBirth}</td>
            <td>{user.address}</td>
            <td>
              <button>Sửa</button>
              <button>Xóa</button>
            </td>
          </tr>
        </>
      ))}
    </table>
  );
}
