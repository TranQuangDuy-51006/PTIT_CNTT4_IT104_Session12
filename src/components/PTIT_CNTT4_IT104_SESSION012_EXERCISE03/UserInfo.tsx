function UserInfo() {
  const user = {
    fullName: "Vũ Trường Giang",
    gender: "Nam",
    dob: "02/01/1999",
    email: "Gillan@gmail.com",
    address: "Đống Đa, Hà Nội",
  };

  return (
    <div>
      <h2>Thông tin cá nhân</h2>
      <ul>
        <li>
          Họ và tên: <b>{user.fullName}</b>
        </li>
        <li>
          Giới tính: <b>{user.gender}</b>
        </li>
        <li>
          Ngày sinh: <b>{user.dob}</b>
        </li>
        <li>
          Email: <b>{user.email}</b>
        </li>
        <li>
          Địa chỉ: <b>{user.address}</b>
        </li>
      </ul>
    </div>
  );
}

export default UserInfo;
