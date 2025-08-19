import "./style.css";

function ActionButtons() {
  return (
    <>
      <td style={{ textAlign: "center" }}>
        <button className="editBtn">Sửa</button>
        <button className="deleteBtn">Xóa</button>
      </td>
    </>
  );
}

export default ActionButtons;
