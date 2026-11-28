const baseURL = "https://pokeapi.co/api/v2";
const dataBox = document.getElementById("dataDisplay");
const nameBox = document.querySelector("#displayName");
const imageBox = document.querySelector("#displayImage");

function capitalize(name) {
  let startingLetter = name[0];
  startingLetter = startingLetter.toUpperCase();
  return startingLetter + name.slice(1);
}

const userPokemon = document.getElementById("userInput");

userPokemon.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    emptyChecker();
  }
});

function emptyChecker() {
  if (userPokemon.value.trim() != "") {
    getPokemon();
  } else {
    dataBox.innerHTML = `Please enter a valid Pokémon Name`;
  }
}

function clearDisplay() {
  imageBox.innerHTML = "";
  nameBox.textContent = "";
  dataDisplay.textContent = "";
  dataDisplay.classList.remove("error");
}

function showPokemon(data) {
  clearDisplay();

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
