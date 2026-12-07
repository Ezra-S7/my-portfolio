
function Card() {
    const title = "My Favorite Team";
    const description = "I enjoy watching basketball and following the NBA.";

    return (
        <div style={{
            backgroundColor: "#f0f0f0",
            padding: "20px",
            borderRadius: "10px",
            width: "250px",
            margin: "10px"
        }}>
            <h2 className="card-title">{title}</h2>
            <p>{description}</p>
        </div>
    );
}

export default Card;
