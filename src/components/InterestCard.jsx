
function InterestCard() {
    const title = "Basketball & the NBA";
    const team = "Golden State Warriors";
    const description = "I enjoy watching NBA games, following different teams and players, and keeping up with the Warriors.";
    const rating = "10/10";

    return (
        <div style={{
            backgroundColor: "#fff3e0",
            padding: "20px",
            borderRadius: "10px",
            width: "250px",
            margin: "10px",
            border: "2px solid #f5a623"
        }}>
            <h2>{title}</h2>
            <div style={{ fontSize: "40px" }}>🏀</div>
            <h3>{team}</h3>
            <p>{description}</p>
            <p><strong>Rating:</strong> {rating}</p>
        </div>
    );
}

export default InterestCard;
