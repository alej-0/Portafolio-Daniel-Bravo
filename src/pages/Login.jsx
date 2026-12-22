import "./Pages.css"

const Login = () => {
    const ingresar = (e) => {
        e.preventDefault()
        window.location.hash = "dashboard"
    }

    return (
        <main className="page">
            <h2 className="page__title">Iniciar sesión</h2>
            <form className="form" onSubmit={ingresar}>
                <input type="email" placeholder="Correo" required />
                <input type="password" placeholder="Contraseña" required />
                <button type="submit">Ingresar</button>
                <a href="/Register">Crear una cuenta</a>
                <a href="/">Regresar</a>
            </form>
        </main>
    )
}

export default Login
