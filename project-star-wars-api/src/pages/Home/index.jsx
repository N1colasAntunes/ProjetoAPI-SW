import './style.css'

function Home() {
    return (
        <div className="home-page">

            <section className="hero">
                <h1>STAR WARS UNIVERSE</h1>

                <p className="subtitle">
                    A long time ago in a galaxy far, far away...
                </p>

                <p className="description">
                    Enter the legendary universe created by George Lucas and
                    discover iconic characters, unforgettable movies,
                    mysterious planets and powerful starships.
                </p>
            </section>

            <section className="info-section">

                <div className="info-card">
                    <h2>👨‍🚀 Characters</h2>

                    <p>
                        Meet legendary heroes and villains like Luke Skywalker,
                        Darth Vader, Leia Organa and many others from across
                        the galaxy.
                    </p>
                </div>

                <div className="info-card">
                    <h2>🎬 Films</h2>

                    <p>
                        Explore all Star Wars movies, their opening crawls,
                        release dates, directors and producers.
                    </p>
                </div>

                <div className="info-card">
                    <h2>🪐 Planets</h2>

                    <p>
                        Travel through famous planets like Tatooine, Naboo,
                        Hoth and Coruscant while learning about their worlds.
                    </p>
                </div>

                <div className="info-card">
                    <h2>🚀 Starships</h2>

                    <p>
                        Discover iconic ships including the Millennium Falcon,
                        X-Wings, Star Destroyers and more.
                    </p>
                </div>

            </section>

            <section className="quote-section">
                <h2>“Do. Or do not. There is no try.”</h2>
                <p>- Yoda</p>
            </section>

        </div>
    )
}

export default Home