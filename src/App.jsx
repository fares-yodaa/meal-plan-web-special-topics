import { Link } from 'react-router-dom'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            Meal Plan Budget
          </Link>
          <nav className="nav">
            <Link to="/">Home</Link>
          </nav>
        </div>
      </header>
      <main className="container main">
        <section className="card">
          <h1>Meal Plan Budget App</h1>
          <p>Plan meals and keep grocery spending within your weekly budget.</p>
          <button type="button" className="btn btn-primary">
            Get started
          </button>
        </section>
      </main>
    </div>
  )
}

export default App
