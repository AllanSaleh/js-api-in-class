// Function to load and display caught pokemon from Local Storage
const teamContainer = document.getElementById("teamContainer");

const loadMyTeam = () => {
    const myTeam = JSON.parse(localStorage.getItem("myTeam")) || []

    if(myTeam.length === 0){
        teamContainer.innerHTML = '<p class="empty-message">No Pokemon caught yet. Go catch some!</p>'
    }

    myTeam.forEach((pokemon, index) => {
        const pokemonCard = document.createElement('div');
        pokemonCard.className = 'pokemon-card';

        pokemonCard.innerHTML = `
        <img class="pokemon-pic" src=${pokemon.sprite} alt=${pokemon.name}>
        <div class="pokemon-info">
            <h3>${pokemon.name}</h3>
            <p>${pokemon.type}</p>
            <p>Height: ${pokemon.height}</p>
            <p>Weight: ${pokemon.weight}</p>
        </div>
        <div class="pokemon-stats">
            <p>HP: ${pokemon.hp}</p>
            <p>Attack: ${pokemon.attack}</p>
        </div>
        `
        teamContainer.appendChild(pokemonCard)
    });
}

window.addEventListener('load', loadMyTeam);