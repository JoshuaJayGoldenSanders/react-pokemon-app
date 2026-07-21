import { useState} from 'react';
import './App.css';

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getPokemon = async () => {
    setLoading(true);
    setError("");
    setPokemon(null);

    try {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon/flygon ');

      if (!response.ok) {
        throw new Error('Pokemon not found');
      }

      const data = await response.json();
      setPokemon(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App"> 
      <h1>Pokemon Viewer</h1>
    
      <button onClick={getPokemon} disabled={loading}>
        {loading ? 'Loading...' : 'Get Pokemon'}
      </button>

      {error && <p className="error">{error}</p>}

      {pokemon && (
        <div classname="pokemon-card">
          <h2>{pokemon.name}</h2>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />

          <p>
            <strong>Height:</strong> {pokemon.height}
          </p>
          <p>
            <strong>Weight:</strong> {pokemon.weight}
          </p>
          <p>
            <strong>Types:</strong> {pokemon.types.map(typeInfo => typeInfo.type.name).join(', ')}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;