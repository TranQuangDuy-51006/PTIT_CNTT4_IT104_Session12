function FormatName() {
  type User = {
    firstName: string;
    lastName: string;
  };
  const user: User = {
    firstName: "Nguyễn Văn",
    lastName: "Nam",
  };
  const formatName = (user: User) => {
    return `${user.firstName} ${user.lastName}`;
  };
  return (
    <>
      <p>Họ và tên: {formatName(user)}</p>
    </>
  );
}

export default FormatName;
