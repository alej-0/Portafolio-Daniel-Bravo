import "./Main.css"
import avatar from "/src/assets/avatar.png"
import flecha from "/src/assets/flecha.svg"

const Main = () => {
    return (
        <main className="main">
            <figure className="main__figure">
                <img src={avatar} alt="Daniel Bravo" className="main__picture"/>
            </figure>
            <img src={flecha} alt="flecha" className="main__arrow"/>
            <div className="main__content">
                <p className="main__greeting">
                    Hola, soy <span className="main__name">Daniel Bravo</span>
                </p>
                <p className="main__intro">Un desarrollador que cree que</p>
                <h2 className="main__title">
                    si lo puedo imaginar <br />
                    lo puedo <span className="main__highlight">crear</span>...
                </h2>
                <p className="main__note">Porque para la imaginación no hay un límite</p>
            </div>
        </main>
    )
}

export default Main