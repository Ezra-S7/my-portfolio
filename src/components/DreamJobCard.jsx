
function DreamJobCard() {
    const jobTitle = "Software Engineer";
    const company = "Google";
    const reason = "I enjoy programming and solving challenging problems.";
    const salary = "$325,000 per year";

    return (
        <div style={{
            backgroundColor: "#e8f0fe",
            padding: "20px",
            borderRadius: "10px",
            width: "250px",
            margin: "10px",
            border: "2px solid #4285f4"
        }}>
            <h2>My Dream Job</h2>
            <div style={{ fontSize: "40px" }}>💻</div>
            <h3>{jobTitle}</h3>
            <h4>{company}</h4>
            <p>{reason}</p>
            <p><strong>Average Salary:</strong> {salary}</p>
        </div>
    );
}

export default DreamJobCard;
