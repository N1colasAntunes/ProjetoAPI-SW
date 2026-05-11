import { useEffect, useState } from "react"
import "./style.css"

const planetsImages = {
    1: "https://static.wikia.nocookie.net/starwars/images/b/b0/Tatooine_TPM.png",
    2: "https://static.wikia.nocookie.net/starwars/images/7/7d/Alderaan.jpg",
    3: "https://static.wikia.nocookie.net/starwars/images/1/1d/Yavin-4-SWCT.png",
    4: "https://static.wikia.nocookie.net/starwars/images/1/1e/Hoth_SWCT.png",
    5: "https://static.wikia.nocookie.net/starwars/images/e/e4/Dagobah.jpg",
    6: "https://static.wikia.nocookie.net/starwars/images/7/7f/Bespin2-Fathead.png",
    7: "https://static.wikia.nocookie.net/starwars/images/1/1d/Endor_BF2.png",
    8: "https://static.wikia.nocookie.net/starwars/images/9/9d/Naboo_planet.png",
    9: "https://static.wikia.nocookie.net/starwars/images/9/95/Coruscant.png",
    10:"https://static.wikia.nocookie.net/starwars/images/4/4a/Kamino-DB.png",
}

function Planets() {
    const [planetsList, setPlanetsList] = useState([])
    const [planetGlobal, setPlanetGlobal] = useState(null)

    // Busca lista de planetas
    useEffect(() => {
        fetch("https://www.swapi.tech/api/planets")
            .then((res) => res.json())
            .then((json) => {
                setPlanetsList(json.results)
            })
    }, [])

    // Busca detalhes do planeta
    const getPlanetData = (idPlanet) => {
        const uri = `https://www.swapi.tech/api/planets/${idPlanet}`

        fetch(uri)
            .then((res) => res.json())
            .then((json) => {
                const planet = json.result.properties

                const planetFetch = {
                    nome: planet.name,
                    clima: planet.climate,
                    terreno: planet.terrain,
                    populacao: planet.population,
                    diametro: planet.diameter,
                    gravidade: planet.gravity,
                    periodoOrbital: planet.orbital_period,
                }

                setPlanetGlobal(planetFetch)

                console.log(planetFetch)
            })
    }

    return (
        <div className="container">
            <div className="header">
                <h1>Planets from Star Wars 🌏</h1>
                <p>Choose a planet!</p>
            </div>

            {planetGlobal && (
                <div className="film-info">
                    <h2>{planetGlobal.nome}</h2>

                    <p>
                        <strong>Clima:</strong>{" "}
                        {planetGlobal.clima}
                    </p>

                    <p>
                        <strong>Terreno:</strong>{" "}
                        {planetGlobal.terreno}
                    </p>

                    <p>
                        <strong>População:</strong>{" "}
                        {planetGlobal.populacao}
                    </p>

                    <p>
                        <strong>Diâmetro:</strong>{" "}
                        {planetGlobal.diametro}
                    </p>

                    <p>
                        <strong>Gravidade:</strong>{" "}
                        {planetGlobal.gravidade}
                    </p>

                    <p>
                        <strong>Período Orbital:</strong>{" "}
                        {planetGlobal.periodoOrbital}
                    </p>
                </div>
            )}

            <div className="cards-container">
                {planetsList.map((item) => (
                    <div className="card" key={item.uid}>

                        <img
                            src={
                                planetsImages[item.uid] ||
                                "https://static.wikia.nocookie.net/starwars/images/5/50/Planetplaceholder.png"
                            }
                            alt={item.name}
                            className="character-image"
                        />

                        <p>{item.name}</p>

                        <button onClick={() => getPlanetData(item.uid)}>
                            Find out more
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Planets