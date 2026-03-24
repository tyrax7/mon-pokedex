import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [pokemonList, setPokemonList] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [selectedGen, setSelectedGen] = useState(1);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim() !== '') {
      navigate(`/pokemon/${searchTerm.toLowerCase()}`);
    }
  };

  const fetchAll = async () => {
    const res = await fetch('https://tyradex.app/api/v1/pokemon');
    const data = await res.json();
    const validPokemon = data.filter(p => p.pokedex_id > 0);
    setPokemonList(validPokemon);
    setShowAll(true);
  };

  const displayedPokemon = pokemonList.filter(p => p.generation === selectedGen);
  const generations = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <div className="container">
      <h1>Pokédex </h1>
      
      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          placeholder="Nom ou numéro (ex: Pikachu, 25)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">Chercher</button>
      </form>

      {!showAll && (
        <button onClick={fetchAll} className="btn-voir-tout">Voir tout</button>
      )}

      {showAll && (
        <>
          <div className="tabs">
            {generations.map(gen => (
              <button 
                key={gen} 
                onClick={() => setSelectedGen(gen)}
                className={`tab-button ${selectedGen === gen ? 'active' : ''}`}
              >
                Gén {gen}
              </button>
            ))}
          </div>

          <div className="grid">
            {displayedPokemon.map((p) => (
              <Link to={`/pokemon/${p.pokedex_id}`} key={p.pokedex_id} className="card">
                <img src={p.sprites.regular} alt={p.name.fr} loading="lazy" />
                <p><b>{p.name.fr}</b></p>
                <small>N°{p.pokedex_id}</small>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Home;