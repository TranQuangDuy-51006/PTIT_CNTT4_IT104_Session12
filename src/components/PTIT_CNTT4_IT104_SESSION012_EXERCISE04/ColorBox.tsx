type Color = {
  colorId: string;
};

function ColorBox({ colorId }: Color) {
  return (
    <div
      style={{
        width: "200px",
        height: "200px",
        backgroundColor: `${colorId}`,
      }}
    >
      Box
    </div>
  );
}

export default ColorBox;
