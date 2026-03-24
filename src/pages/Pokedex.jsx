import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Pokedex() {
  const [pokemons, setPokemons] = useState([]);
  const [filteredPokemons, setFilteredPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedGen, setSelectedGen] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  useEffect(() => {
    setLoading(true);
    fetch('https://tyradex.app/api/v1/pokemon')
      .then(res => res.json())
      .then(data => {
        const list = data.filter(p => p.pokedex_id > 0);
        setPokemons(list);
        setFilteredPokemons(list);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = pokemons;
    if (selectedGen !== 'all') {
      result = result.filter(p => p.generation === parseInt(selectedGen));
    }
    if (selectedType !== 'all') {
      result = result.filter(p => 
        p.types?.some(t => t.name.toLowerCase() === selectedType.toLowerCase())
      );
    }
    setFilteredPokemons(result);
    setCurrentPage(1);
  }, [selectedGen, selectedType, pokemons]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredPokemons.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredPokemons.length / itemsPerPage);

  const typesList = ["Acier", "Combat", "Dragon", "Eau", "Électrik", "Fée", "Feu", "Glace", "Insecte", "Normal", "Plante", "Poison", "Psy", "Roche", "Sol", "Spectre", "Vol"];

  if (loading) return <div className="container"><h1>Chargement des archives...</h1></div>;

  return (
    <div className="container">
      <Link to="/" className="btn-back">⬅ Retour</Link>
      <h1>Archives Royales</h1>

      <div className="filter-panel">
        <div className="filter-group">
          <label>Génération</label>
          <select className="filter-select" value={selectedGen} onChange={(e) => setSelectedGen(e.target.value)}>
            <option value="all">Toutes</option>
            {[1,2,3,4,5,6,7,8,9].map(g => <option key={g} value={g}>Gen {g}</option>)}
          </select>
        </div>

        <div className="filter-group">
          <label>Type</label>
          <select className="filter-select" value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
            <option value="all">Tous les types</option>
            {typesList.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="grid">
        {currentItems.map(p => (
          <Link to={`/pokemon/${p.pokedex_id}`} key={p.pokedex_id} className="card">
            <img src={p.sprites.regular} alt={p.name.fr} loading="lazy" />
            <p>{p.name.fr}</p>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination-container">
          <button 
            className="btn-pagination" 
            disabled={currentPage === 1} 
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            Précédent
          </button>
          
          <span className="page-info">
            {currentPage} / {totalPages}
          </span>

          <button 
            className="btn-pagination" 
            disabled={currentPage === totalPages} 
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Suivant
          </button>
        </div>
      )}
    </div>
  );
}