import { useState } from "react";
import { useEffect } from "react";
const films = [
  { id: 1, title: 'Inception', genere: 'Fantascienza' },
  { id: 2, title: 'Il Padrino', genere: 'Thriller' },
  { id: 3, title: 'Titanic', genere: 'Romantico' },
  { id: 4, title: 'Batman', genere: 'Azione' },
  { id: 5, title: 'Interstellar', genere: 'Fantascienza' },
  { id: 6, title: 'Pulp Fiction', genere: 'Thriller' },
  { id: 7, title: 'The Dark Knight', genere: 'Azione' },
  { id: 8, title: 'Forrest Gump', genere: 'Drammatico' },
  { id: 9, title: 'Avatar', genere: 'Fantascienza' },
  { id: 10, title: 'Joker', genere: 'Drammatico' },
  { id: 11, title: 'La La Land', genere: 'Romantico' }
];



function App() {
  const [listaFilms, setListaFilms] = useState(films);
  const [search, setSearch] = useState('');



  const [listaFilmFiltrata, setlistaFilmFiltrata] = useState(listaFilms);
  useEffect(() => {
    const filmFiltrato = listaFilms.filter((film) => {
      if (search === "") return true;
      return film.genere === search
    })
    setlistaFilmFiltrata(filmFiltrato);
  }, [search])



  const changeInputHandler = (event) => {
    const target = event.target;
    const targetValue = target.value;
    setSearch(targetValue);
    console.log(targetValue);
  }
  return <>
    <div className="d-flex justify-content-center">
      <ul className="list-group w-50 mt-4">
        {listaFilmFiltrata.map((film) => {
          return <li key={film.id} className="list-group-item">
            {film.title} {film.genere}
          </li>
        })}
      </ul>
    </div>
    <div className="d-flex justify-content-center mt-3">
      <div className="d-flex flex-column mt-3 w-50">
        <h1 className="text-white">Seleziona genere</h1>
        <select value={search} onChange={changeInputHandler} className="form-select">
          <option value="">seleziona genere</option>
          <option value="Azione">Azione</option>
          <option value="Thriller">Thriller</option>
          <option value="Romantico">Romantico</option>
          <option value="Fantascienza">Fantascienza</option>
        </select>
      </div>
    </div>
  </>
}
export default App;
