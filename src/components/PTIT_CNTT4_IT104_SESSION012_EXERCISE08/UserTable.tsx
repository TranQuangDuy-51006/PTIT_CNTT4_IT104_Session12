import UserRow from "./UserRow";
import "./style.css";
const users = [
  {
    id: 1,
    name: "Malcolm Lockyer",
    dob: "21/03/1961",
    gender: "Nam",
    address: "New york",
  },
  { id: 2, name: "Maria", dob: "11/02/1990", gender: "Nữ", address: "London" },
];

function UserTable() {
  return (
    <div style={{ padding: "20px" }}>
      <table
        className="table"
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr className="headerTable">
            <th>STT</th>
            <th>Họ và tên</th>
            <th>Ngày sinh</th>
            <th>Giới tính</th>
            <th>Địa chỉ</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, index) => (
            <UserRow key={u.id} index={index} user={u} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;
