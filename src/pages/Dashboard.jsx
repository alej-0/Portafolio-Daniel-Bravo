import "./Pages.css"

const Dashboard = () => {
    return (
        <main className="page">
            <h2 className="page__title">Dashboard</h2>
            <div className="cards">
                <article className="card">Proyectos<strong>5</strong></article>
                <article className="card">Tecnologías<strong>4</strong></article>
                <article className="card">Mensajes<strong>2</strong></article>
            </div>
            <a href="/" className="regresar">Regresar</a>
        </main>
    )
}

export default Dashboard
