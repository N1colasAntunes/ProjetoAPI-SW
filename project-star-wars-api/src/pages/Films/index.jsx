import { useState } from "react"
import "./style.css"

const filmsList = [
    {
        id: 1,
        title: "A New Hope",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/9/9b/ANHposter.jpg"
    },
    {
        id: 2,
        title: "The Empire Strikes Back",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/3/3c/SW_-_Empire_Strikes_Back.jpg"
    },
    {
        id: 3,
        title: "Return of the Jedi",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/b/b2/ReturnOfTheJediPoster1983.jpg"
    },
    {
        id: 4,
        title: "The Phantom Menace",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/6/6b/Phantom_Menace_poster.jpg"
    },
    {
        id: 5,
        title: "Attack of the Clones",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/6/6a/Attack_of_the_Clones_poster.jpg"
    },
    {
        id: 6,
        title: "Revenge of the Sith",
        imagem:
            "https://static.wikia.nocookie.net/starwars/images/7/7c/Revenge_of_the_Sith_poster.jpg"
    },
]

function Films() {
    const [filmGlobal, setFilmGlobal] = useState(null)

    const getFilmData = (idFilm) => {
        const uri = `https://swapi.info/api/films/${idFilm}`

        fetch(uri)
            .then((res) => res.json())
            .then((json) => {
                const filmFetch = {
                    titulo: json.title,
                    episodio: json.episode_id,
                    diretor: json.director,
                    produtor: json.producer,
                    lancamento: json.release_date,
                    abertura: json.opening_crawl,
                }

                setFilmGlobal(filmFetch)
                console.log(filmFetch)
            })
    }

    return (
        <div className="container">
            <div className="header">
                <h1>Star Wars Films</h1>
                <p>Choose a film!</p>
            </div>

            {filmGlobal && (
                <div className="film-info">
                    <h2>Título: {filmGlobal.titulo}</h2>

                    <p>Episódio: {filmGlobal.episodio}</p>

                    <p>Diretor: {filmGlobal.diretor}</p>

                    <p>Produtor: {filmGlobal.produtor}</p>

                    <p>Lançamento: {filmGlobal.lancamento}</p>

                    <div className="opening">
                        <h3>Opening Crawl:</h3>

                        <p>{filmGlobal.abertura}</p>
                    </div>
                </div>
            )}

            <div className="cards-container">
                {filmsList.map((item) => (
                    <div className="card" key={item.id}>

                        <img
                            src={item.imagem}
                            alt={item.title}
                            className="character-image"
                        />

                        <p>{item.title}</p>

                        <button onClick={() => getFilmData(item.id)}>
                            Find out more
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Films