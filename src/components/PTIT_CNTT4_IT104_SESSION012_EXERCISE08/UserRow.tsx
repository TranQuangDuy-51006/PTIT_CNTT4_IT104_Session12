import ActionButtons from "./ActionButtons";
import "./style.css";

type User = {
  id: number;
  name: string;
  dob: string;
  gender: string;
  address: string;
};

type UserRowProps = {
  index: number;
  user: User;
};

function UserRow({ index, user }: UserRowProps) {
  return (
    <tr>
      <td>{index + 1}</td>
      <td>{user.name}</td>
      <td>{user.dob}</td>
      <td>{user.gender}</td>
      <td>{user.address}</td>
      <ActionButtons />
    </tr>
  );
}

export default UserRow;
