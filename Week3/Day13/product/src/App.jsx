import ProductCounter from "./components/ProductCounter";
import "./App.css";

function App() {
    return (
        <main className="app">
            <section className="hero" aria-labelledby="page-title">
                <span className="eyebrow">BAIKU GEAR / 01</span>
                <h1 id="page-title">Ride ready.<br />Built to last.</h1>
                <p className="hero-copy">
                    Purpose-built motorcycle gear for riders who expect comfort,
                    control, and durability on every journey.
                </p>
            </section>

            <ProductCounter />
        </main>
    );
}

export default App;