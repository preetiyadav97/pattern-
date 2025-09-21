const Grid = ({ grid }) => {
    return (
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${grid[0].length}, 40px)` }}>
            {grid.flat().map((cell, idx) => (
                <div
                    key={idx}
                    onClick={() => {
                        if (cell.color === "black") {
                            grid[Math.floor(idx / grid[0].length)][idx % grid[0].length].color = "red";
                        }
                    }}
                    style={{
                        width: 40,
                        height: 40,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "10px", 
                        background: cell.color,
                        border: "1px solid #222",
                        color: "white",
                        cursor: "pointer"
                    }}
                >
                    {cell.number}
                </div>

            ))}
        </div>
    );
};

export default Grid;
