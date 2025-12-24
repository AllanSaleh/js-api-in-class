// 1. get the pokemon name input from the form

const myInput = document.getElementById("searchBar");
const myForm =document.getElementsByTagName("form")[0];
const cardContainer = document.getElementsByClassName("card-container")[0];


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

// 4. build a card using the poke info

// ==================== INCLASS ASSIGNMENT ========================
// Create a function that takes in the refined pokeData
// Creates an HTML card
// include sprite image, name, type, hp, weight, height, attack
// add the card to the document