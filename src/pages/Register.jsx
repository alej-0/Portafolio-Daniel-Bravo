import "./Pages.css"

const Registro = () => {
    const registrar = (e) => {
        e.preventDefault()
        window.location.hash = "login"
    }

    return (
        <main className="page">
            <h2 className="page__title">Registro</h2>
            <form className="form" onSubmit={registrar}>
                <input type="text" placeholder="Nombre" required />
                <input type="email" placeholder="Correo" required />
                <input type="password" placeholder="Contraseña" required />
                <button type="submit">Registrarme</button>
                <a href="/Login">Ya tengo cuenta</a>
                <a href="/">Regresar</a>
            </form>
        </main>
    )
}

export default Registro
