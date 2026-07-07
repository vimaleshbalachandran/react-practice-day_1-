function Navbar() {

    return (

        <header
            style={{
                backgroundColor: "#111",
                padding: "20px",
                position: "sticky",
                top: "0",
                width: "100%"
            }}
        >

            <nav
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "40px"
                }}
            >

                <a href="#about" style={{ color: "white", textDecoration: "none" }}>
                    ABOUT
                </a>

                <a href="#skills" style={{ color: "white", textDecoration: "none" }}>
                    SKILLS
                </a>

                <a href="#home" style={{ color: "white", textDecoration: "none" }}>
                    HOME
                </a>

                <a href="#achievements" style={{ color: "white", textDecoration: "none" }}>
                    ACHIEVEMENTS
                </a>

                <a href="#contact" style={{ color: "white", textDecoration: "none" }}>
                    CONTACT
                </a>

            </nav>

        </header>

    );

}

export default Navbar;