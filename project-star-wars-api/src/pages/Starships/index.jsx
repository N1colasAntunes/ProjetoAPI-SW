import { useState } from "react"
import "./style.css"

const starshipsList = [
    {
        id: 2,
        nome: "CR90 corvette",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/4/43/TantiveIV-TSWB.png"
    },
    {
        id: 3,
        nome: "Star Destroyer",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/e/e4/Star_Destroyer.png"
    },
    {
        id: 5,
        nome: "Sentinel-class landing craft",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/2/2b/Sentinelnegvv.png"
    },
    {
        id: 9,
        nome: "Death Star",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/9/94/DeathStar2.jpg"
    },
    {
        id: 11,
        nome: "Y-wing",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/9/9b/Ywing-SWBdice.png"
    },
    {
        id: 10,
        nome: "Millennium Falcon",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/8/80/Millennium_Falcon.png"
    },
    {
        id: 13,
        nome: "TIE Advanced x1",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/1/1d/Vader_TIEAdvanced_SWB.png"
    },
    {
        id: 15,
        nome: "Executor",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/0/0c/Executor_BF2.png"
    },
    {
        id: 12,
        nome: "X-wing",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/3/3d/X-wing_Fathead.png"
    },
    {
        id: 17,
        nome: "Rebel transport",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/7/7f/GR-75_Medium_Transport.jpg"
    },
]

function Starships() {
    const [shipGlobal, setShipGlobal] = useState(null)

    const getShipData = (idShip) => {
        const uri = `https://www.swapi.tech/api/starships/${idShip}`

        fetch(uri)
            .then((res) => res.json())
            .then((json) => {
                const ship = json.result.properties

                const shipFetch = {
                    nome: ship.name,
                    modelo: ship.model,
                    fabricante: ship.manufacturer,
                    custo: ship.cost_in_credits,
                    velocidade: ship.max_atmosphering_speed,
                    tripulacao: ship.crew,
                    passageiros: ship.passengers,
                }

                setShipGlobal(shipFetch)

                console.log(shipFetch)
            })
    }

    return (
        <div className="container">
            <div className="header">
                <h1>Starships Star Wars 🚀</h1>
                <p>Choose a starship!</p>
            </div>

            {shipGlobal && (
                <div className="film-info">
                    <h2>{shipGlobal.nome}</h2>

                    <p>
                        <strong>Modelo:</strong>{" "}
                        {shipGlobal.modelo}
                    </p>

                    <p>
                        <strong>Fabricante:</strong>{" "}
                        {shipGlobal.fabricante}
                    </p>

                    <p>
                        <strong>Custo:</strong>{" "}
                        {shipGlobal.custo}
                    </p>

                    <p>
                        <strong>Velocidade:</strong>{" "}
                        {shipGlobal.velocidade}
                    </p>

                    <p>
                        <strong>Tripulação:</strong>{" "}
                        {shipGlobal.tripulacao}
                    </p>

                    <p>
                        <strong>Passageiros:</strong>{" "}
                        {shipGlobal.passageiros}
                    </p>
                </div>
            )}

            <div className="cards-container">
                {starshipsList.map((item) => (
                    <div className="card" key={item.id}>

                        <img
                            src={item.imagem}
                            alt={item.nome}
                            className="character-image"
                        />

                        <p>{item.nome}</p>

                        <button onClick={() => getShipData(item.id)}>
                            Find out more
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Starships