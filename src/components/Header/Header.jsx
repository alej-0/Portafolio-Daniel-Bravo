import "./Header.css"
import logo from "/src/assets/logo.svg"

const Header = () => {
    return (
        <header className="header">
            <div className="header__brand">
                <img src={logo} alt="logo" className="header__logo"/>
                <h1 className="header__name">Daniel Bravo</h1>
            </div>
            <nav className="header__nav">
                <a href="#proyectos" className="header__link">Proyectos</a>
                <a href="#about" className="header__link">Sobre mí</a>
                <a href="#contacto" className="header__link">Contáctame</a>
            </nav>
        </header>
    )
}

export default Header