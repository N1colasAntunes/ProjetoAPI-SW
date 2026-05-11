import { useState } from "react"
import "./style.css"

const charactersList = [
    {
        id: 1,
        nome: "Luke Skywalker",
        imagem:
            "https://vignette.wikia.nocookie.net/starwars/images/2/20/LukeTLJ.jpg"
    },
    {
        id: 2,
        nome: "C-3PO",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/6/66/C-3PO_TLJ.png"
    },
    {
        id: 3,
        nome: "R2-D2",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/e/eb/ArtooTFA2-Fathead.png"
    },
    {
        id: 4,
        nome: "Darth Vader",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/7/76/Darth_Vader.jpg"
    },
    {
        id: 5,
        nome: "Leia Organa",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/1/1b/Leia_-_EPIV.jpg"
    },
]

function Characters() {
    const [characterGlobal, setCharacterGlobal] = useState(null)

    const getCharacterData = (idCharacter) => {
        const uri = `https://swapi.py4e.com/api/people/${idCharacter}`

        fetch(uri)
            .then((res) => res.json())
            .then((json) => {
                const characterFetch = {
                    nome: json.name,
                    altura: json.height,
                    peso: json.mass,
                    genero: json.gender,
                    nascimento: json.birth_year,
                }

                setCharacterGlobal(characterFetch)
                console.log(characterFetch)
            })
    }

    return (
        <div className="container">
            <div className="header">
                <h1>People from Star Wars</h1>
                <p>Choose your Character!</p>
            </div>

            {characterGlobal && (
                <div className="character-info">
                    <h2>Nome: {characterGlobal.nome}</h2>
                    <p>Altura: {characterGlobal.altura}</p>
                    <p>Peso: {characterGlobal.peso}</p>
                    <p>Gênero: {characterGlobal.genero}</p>
                    <p>Nascimento: {characterGlobal.nascimento}</p>
                </div>
            )}

            <div className="cards-container">
                {charactersList.map((item) => (
                    <div className="card" key={item.id}>

                        <img
                            src={item.imagem}
                            alt={item.nome}
                            className="character-image"
                        />

                        <p>{item.nome}</p>

                        <button onClick={() => getCharacterData(item.id)}>
                            Find out more
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Characters