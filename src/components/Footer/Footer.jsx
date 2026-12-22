import "./Footer.css"

const Footer = () => {
    return (
        <footer className="footer" id="contacto">
            <p className="footer__name">Daniel Bravo</p>
            <nav className="footer__nav">
                <a href="#header" className="footer__link">Inicio</a>
                <a href="/dashboard" className="footer__link">Dashboard</a>
            </nav>
            <p className="footer__copy">© 2026 Daniel Bravo</p>
        </footer>
    )
}

export default Footer
