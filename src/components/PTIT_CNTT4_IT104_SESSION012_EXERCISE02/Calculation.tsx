function Calculation() {
  const addition = (a: number, b: number) => a + b;
  const subtraction = (a: number, b: number) => a - b;
  const multiplication = (a: number, b: number) => a * b;
  const division = (a: number, b: number) => a / b;

  const a = 10;
  const b = 10;

  return (
    <>
      <h2>Danh sách kết quả</h2>
      <ul>
        <li>
          {a} + {b} = {addition(a, b)}
        </li>
        <li>
          {a} - {b} ={subtraction(a, b)}
        </li>
        <li>
          {a} * {b} = {multiplication(a, b)}
        </li>
        <li>
          {a} / {b} = {division(a, b)}
        </li>
      </ul>
    </>
  );
}

export default Calculation;
