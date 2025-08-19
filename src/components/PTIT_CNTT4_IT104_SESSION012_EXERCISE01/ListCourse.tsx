function ListCourse() {
  const course = [
    {
      id: 1,
      name: "HTML",
    },
    {
      id: 2,
      name: "CSS",
    },
    {
      id: 3,
      name: "Javascript",
    },
    {
      id: 4,
      name: "ReactJS",
    },
  ];
  return (
    <>
      <h2>Danh sách khóa học</h2>
      <ol>
        {course.map((c) => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ol>
    </>
  );
}

export default ListCourse;
