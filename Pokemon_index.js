const baseURL = "https://pokeapi.co/api/v2";
const dataBox = document.getElementById("dataDisplay");
const inputBox = document.getElementById("userInput");
const nameBox = document.querySelector("#displayName");
const imageBox = document.querySelector("#displayImage");
const typeBox = document.getElementById("typeBadges");
const card = document.querySelector(".display");
let searchBox = [];
const suggestionBox = document.querySelector("#suggestions");

let currentId = null;
const MAX_ID = 1025;

const typeColors = {
  normal: "#a8a77a",
  fire: "#ee8130",
  water: "#6390f0",
  electric: "#f7d02c",
  grass: "#7ac74c",
  ice: "#96d9d6",
  fighting: "#c22e28",
  poison: "#a33ea1",
  ground: "#e2bf65",
  flying: "#a98ff3",
  psychic: "#f95587",
  bug: "#a6b91a",
  rock: "#b6a136",
  ghost: "#735797",
  dragon: "#6f35fc",
  dark: "#705746",
  steel: "#b7b7ce",
  fairy: "#d685ad",
};

function capitalize(name) {
  let startingLetter = name[0];
  startingLetter = startingLetter.toUpperCase();
  return startingLetter + name.slice(1);
}

const userPokemon = document.getElementById("userInput");

userPokemon.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    search();
  }
});

function search() {
  emptyChecker();
  clearSuggestions();
  inputBox.style.borderRadius = "5px";
  suggestionBox.style.backgroundColor = "transparent";
}

function clearSuggestions() {
  suggestionBox.innerHTML = "";
}

function emptyChecker() {
  if (userPokemon.value.trim() != "") {
    getPokemon();
  } else {
    clearDisplay();
    dataBox.innerHTML = `Please enter a valid Pokémon Name`;
  }
}

function clearDisplay() {
  imageBox.innerHTML = "";
  nameBox.textContent = "";
  typeBox.innerHTML = "";
  card.style.removeProperty("--type-color");
  dataDisplay.textContent = "";
  dataDisplay.classList.remove("error");
}

function previous() {
  if (currentId === null) {
    currentId = MAX_ID;
  }

  let newId = currentId - 1;

  if (newId < 1) {
    newId = MAX_ID;
  }

  userPokemon.value = newId;
  getPokemon();
}

function next() {
  if (currentId === null) {
    currentId = 0;
  }

  let newId = currentId + 1;

  if (newId > MAX_ID) {
    newId = 1;
  }

  userPokemon.value = newId;
  getPokemon();
}

function showPokemon(data) {
  clearDisplay();
  currentId = data.id;
  const weightKg = data.weight / 10;
  const heightCm = data.height * 10;

  const image =
    data.sprites.other["official-artwork"].front_default ||
    data.sprites.front_default;

  if (image) {
    imageBox.innerHTML = `<img width="200" height="200" src="${image}" alt="Artwork of ${data.name}">`;
  }

  nameBox.textContent = capitalize(data.name);
  dataBox.innerHTML = `
    ID: ${data.id}
    <br>
    Weight: ${weightKg} Kilograms
    <br>
    Height: ${heightCm} Centimeters
  `;

  data.types.forEach((t) => {
    const name = t.type.name;
    const badge = document.createElement("span");
    badge.className = "type-badge";
    badge.textContent = capitalize(name);
    badge.style.backgroundColor = typeColors[name] || "#777";
    typeBox.appendChild(badge);
  });

  const primaryType = data.types[0].type.name;
  card.style.setProperty("--type-color", typeColors[primaryType] || "#777");
}

async function getPokemon() {
  dataBox.textContent = "Loading...";

  const userPokemon = document.getElementById("userInput").value;

  const query = userPokemon.toLowerCase().trim();

  let url = `${baseURL}/pokemon/${query}`;

  try {
    const response = await fetch(url);

    const data = await response.json();

    showPokemon(data);
  } catch {
    document.querySelector("#displayName").innerHTML = "";
    document.querySelector("#displayImage").innerHTML = "";
    dataBox.innerHTML = `Error, ${userPokemon} does not exist`;
  }
}

async function getPokemonNames() {
  let url = `https://pokeapi.co/api/v2/pokemon?limit=2000`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    searchBox = data.results.map((f) => f.name);
  } catch {
    dataBox.innerHTML = `An error has occured! The API might be down :C`;
  }
}

getPokemonNames();

userPokemon.addEventListener("input", (event) => {
  let current = userPokemon.value.trim().toLowerCase();

  suggestionBox.innerHTML = "";
  if (current === "") return;

  let match = searchBox.filter((searchBox) => searchBox.startsWith(current));
  match = match.slice(0, 8);

  if (match.length === 0) {
    let suggestion = document.createElement("li");
    suggestion.textContent = "Hmm... Nothing there";
    suggestionBox.appendChild(suggestion);
  }

  inputBox.style.borderRadius = "5px 5px 0 0";
  suggestionBox.style.backgroundColor = "white";

  for (const item of match) {
    let suggestion = document.createElement("li");
    suggestion.textContent = capitalize(item);
    suggestionBox.appendChild(suggestion);

    suggestion.addEventListener("click", (event) => {
      userPokemon.value = item;
      search();
    });
  }
});
