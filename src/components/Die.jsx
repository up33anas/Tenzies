export default function Die(props) {
  const styles = {
    backgroundColor: props.isHeld ? "#59E391" : "white",
    border: "2px solid #333",
    borderRadius: "8px",
    width: "60px",
    height: "60px",
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gridTemplateRows: "repeat(3, 1fr)",
    justifyItems: "center",
    alignItems: "center",
    cursor: "pointer",
    fontSize: "1.2rem",
  };

  // Map value -> pip positions (grid layout 3x3, numbered 1–9 like a numpad)
  const pipPositions = {
    1: [5],
    2: [1, 9],
    3: [1, 5, 9],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9],
  };

  const pips = pipPositions[props.value].map((pos, i) => (
    <span
      key={i}
      style={{
        gridArea: getGridArea(pos),
        width: "12px",
        height: "12px",
        borderRadius: "50%",
        backgroundColor: "black",
      }}
    ></span>
  ));

  function getGridArea(pos) {
    // Map 1–9 to row/col in CSS grid
    const mapping = {
      1: "1 / 1",
      2: "1 / 2",
      3: "1 / 3",
      4: "2 / 1",
      5: "2 / 2",
      6: "2 / 3",
      7: "3 / 1",
      8: "3 / 2",
      9: "3 / 3",
    };
    return mapping[pos];
  }

  return (
    <button
      style={styles}
      onClick={props.hold}
      aria-pressed={props.isHeld}
      aria-label={`Die with value ${props.value}, 
            ${props.isHeld ? "held" : "not held"}`}
    >
      {pips}
    </button>
  );
}
