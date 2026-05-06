import { useState } from "react";
import { useEffect } from "react";
const films = [
  { id: 1, title: 'Inception', genre: 'Fantascienza' },
  { id: 2, title: 'Il Padrino', genre: 'Thriller' },
  { id: 3, title: 'Titanic', genre: 'Romantico' },
  { id: 4, title: 'Batman', genre: 'Azione' },
  { id: 5, title: 'Interstellar', genre: 'Fantascienza' },
  { id: 6, title: 'Pulp Fiction', genre: 'Thriller' }
];



function App() {
  const [listaFilms, setListaFilms] = useState(films);
  const [search, setSearch] = useState('');


  



  const changeInputHandler = (event) => {
    const target = event.target;
    const targetValue = target.value;
    console.log(targetValue);
  }
  return <>
    <ul>
      {listaFilms.map((film) => {
        return <li key={film.id}>
          {film.title} {film.genre}
        </li>
      })}
    </ul>
    <h1>Seleziona genere</h1>
    <select value={search} onChange={changeInputHandler} >
      <option value="">seleziona genere</option>
      <option value="azione">azione</option>
      <option value="thriller">thriller</option>
      <option value="romantico">romantico</option>
      <option value="fantascienza">fantascienza</option>
    </select>
  </>
}
export default App;
