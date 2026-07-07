function Skills() {

    const containerStyle = {
        backgroundColor: "#f5f5f5",
        padding: "70px",
        textAlign: "center"
    };

    const titleStyle = {
        color: "orange",
        fontSize: "40px",
        marginBottom: "25px"
    };

    const buttonStyle = {
        backgroundColor: "#2E8B57",
        color: "white",
        border: "none",
        padding: "12px 25px",
        margin: "10px",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "16px"
    };

    return (

        <section id="skills" style={containerStyle}>

            <h1 style={titleStyle}>Skills</h1>

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "15px", marginTop: "20px" }}>
                <button style={buttonStyle}>Java</button>
                <button style={buttonStyle}>React</button>
                <button style={buttonStyle}>HTML</button>
                <button style={buttonStyle}>CSS</button>
                <button style={buttonStyle}>JavaScript</button>
                <button style={buttonStyle}>Node.js</button>
            </div>

        </section>

    );

}

export default Skills;