// 1. get the pokemon name input from the form

const myInput = document.getElementById("searchBar");
const myForm = document.getElementsByTagName("form")[0];
const cardContainer = document.getElementsByClassName("cardContainer")[0];

const getPokemon = async (pokemon) => {
    // 2. add name into pokeapi url
    // 3. Fetch the endpoint of the url we created
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
    const data = await response.json();
    // name, type, hp stat, height, weight, attack, sprite
    const pokeData = {
        name: data.name,
        type: data.types[0].type.name,
        hp: data.stats[0].base_stat,
        height: data.height,
        weight: data.weight,
        attack: data.stats[1].base_stat,
        sprite: data.sprites.other.dream_world.front_default
    }
    return pokeData;
}

const catchPokemon = (pokeData) => {
    const isCaught = Math.random() < 0.5;

    if(isCaught){
        // Get existing team from localStorage
        const myTeam = JSON.parse(localStorage.getItem("myTeam")) || [];
        // Add new pokemon to team
        myTeam.push(pokeData);
        // Save back to local storage
        localStorage.setItem("myTeam", JSON.stringify(myTeam));
        alert(`Success! You caught ${pokeData.name}`);
    } else {
        alert(`You failed to catch ${pokeData.name}. Try again!`);
    }
}

// 4. build a card using the poke info

// ==================== INCLASS ASSIGNMENT ========================
// Create a function that takes in the refined pokeData
// Creates an HTML card
// include sprite image, name, type, hp, weight, height, attack
// add the card to the document

const displayPokemon = (pokedata) => {
    cardContainer.innerHTML = '';
    const myCard = document.createElement('div');
    myCard.className = 'my-card';

    myCard.innerHTML = `
        <img class='pokePic' src=${pokedata.sprite}>
        <div class="info">
            <h3>${pokedata.name}</h3>
            <p>${pokedata.type}</p>
            <h3>Stats:</h3>
            <p>HP: ${pokedata.hp} - ATK: ${pokedata.attack}</p>
            <button class='catchBtn' id='catchBtn'>Catch Pokemon</button>
        </div>
    `

    cardContainer.appendChild(myCard);

    const catchBtn = document.getElementById('catchBtn');
    catchBtn.addEventListener('click', ()=>catchPokemon(pokedata));
}

myForm.addEventListener("submit", async (event)=>{
    event.preventDefault()
    const pokemon = myInput.value; //value is the text within the input
    const pokeData = await getPokemon(pokemon);
    console.log(pokeData);
    displayPokemon(pokeData);
    myInput.value = '';
})