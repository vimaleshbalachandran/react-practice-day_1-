function Header() {

    const containerStyle = {
        background: "linear-gradient(135deg, #e2e5eb, #111827)",
        padding: "80px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        marginBottom: "2rem",
        color: "white",
        borderRadius: "10px"
        
    }

    const titleStyle = {
        color: "#f59e0b",
        fontSize: "55px",
        margin: "0"
    }

    const subtitleStyle = {
        color: "#d1d5db",
        fontSize: "22px",
        margin: "15px 0"
    }

    const buttonStyle = {
        backgroundColor: "#f59e0b",
        color: "white",
        border: "none",
        padding: "12px 30px",
        cursor: "pointer",
        borderRadius: "8px",
        fontSize: "16px"
    }

    return(

        <header style={{width:"100%"}}>

            <div style={containerStyle}>

                <h1 style={titleStyle}>
                    Vimalesh
                </h1>

                <p style={subtitleStyle}>
                    Java Developer | React Learner
                </p>

                <button style={buttonStyle}>
                    Hire Me
                </button>

            </div>

        </header>

    )

}

export default Header