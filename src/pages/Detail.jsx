import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://tyradex.app/api/v1/pokemon/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPokemon(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="container center"><h2>Chargement...</h2></div>;
  if (!pokemon || pokemon.status === 404) return <div className="container center"><h2>Pokémon introuvable.</h2></div>;

  const statNames = {
    hp: 'PV',
    atk: 'Attaque',
    def: 'Défense',
    spe_atk: 'Atk Spé',
    spe_def: 'Déf Spé',
    vit: 'Vitesse'
  };

  return (
    <div className="container">
      <div className="nav-top">
        <button onClick={() => navigate(-1)} className="btn-nav">⬅ Retour</button>
        <Link to="/" className="btn-nav">Accueil</Link>
      </div>
      
      <div className="center">
        <h1>{pokemon.name.fr} <span className="text-gray">#{pokemon.pokedex_id}</span></h1>
        
        <div className="images-container">
          <div className="image-box">
            <img src={pokemon.sprites.regular} alt={pokemon.name.fr} className="big-img" />
            <p className="text-gray">Normal</p>
          </div>
          {pokemon.sprites.shiny && (
            <div className="image-box">
              <img src={pokemon.sprites.shiny} alt={`${pokemon.name.fr} Shiny`} className="big-img" />
              <p className="text-gray">Chromatique (Shiny)</p>
            </div>
          )}
        </div>

        <div className="main-details-box">
          <div className="types-banner">
            {pokemon.types?.map((t) => (
              <div key={t.name} className="type-badge">
                <img src={t.image} alt={t.name} width="25" />
                <span>{t.name}</span>
              </div>
            ))}
          </div>

          <div className="details-grid">
            <div className="info-box">
              <h3>Informations</h3>
              <p><strong>Catégorie :</strong> {pokemon.category}</p>
              <p><strong>Taille :</strong> {pokemon.height}</p>
              <p><strong>Poids :</strong> {pokemon.weight}</p>
              <p><strong>Génération :</strong> {pokemon.generation}</p>
            </div>

            <div className="stats-box">
              <h3>Statistiques</h3>
              {pokemon.stats && Object.entries(pokemon.stats).map(([key, value]) => (
                <div key={key} className="stat-row">
                  <span className="stat-label">{statNames[key]}</span>
                  <div className="stat-bar-bg">
                    <div className="stat-bar-fill" style={{ width: `${(value / 255) * 100}%` }}></div>
                  </div>
                  <span className="stat-value">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {(pokemon.evolution?.pre || pokemon.evolution?.next) && (
          <div className="evolution-box">
            <h3>Chaîne d'évolution</h3>
            <div className="evolution-chain">
              {pokemon.evolution.pre?.map((evo) => (
                <Link key={evo.pokedex_id} to={`/pokemon/${evo.pokedex_id}`} className="evo-link">
                  {evo.name}
                </Link>
              ))}
              <span className="evo-current">{pokemon.name.fr}</span>
              {pokemon.evolution.next?.map((evo) => (
                <Link key={evo.pokedex_id} to={`/pokemon/${evo.pokedex_id}`} className="evo-link">
                  {evo.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}