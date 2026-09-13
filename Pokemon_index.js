const baseURL = "https://pokeapi.co/api/v2/"

function capitalize(name) {
  let startingLetter = name[0];
  startingLetter = startingLetter.toUpperCase();
  return startingLetter + name.slice(1);
};



function capitalize(name) {
  let startingLetter = name[0];
  startingLetter = startingLetter.toUpperCase();
  return startingLetter + name.slice(1);
};

const input = document.getElementById("userInput");

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getPokemon();
} 
});


async function getPokemon() {
  const input = document.getElementById("userInput").value

	let url = `${baseURL}/pokemon/${input}`;

	try {
		const response = await fetch(url);

		const data = await response.json();

		const weight = data.weight/10

		let height = data.height

		const image = data.sprites.other["official-artwork"].front_default
		
		document.querySelector('#displayImage')
		.innerHTML = `<img width="200" height="200" src= "${image}">`

		document.querySelector('#displayName')
		.innerHTML = `${capitalize(data.name)}`

		if (height < 10) {
			height = height*10

			document.querySelector('#dataDisplay')
			.innerHTML = `
			ID: ${data.id}
			<br>
			Weight: ${weight} Kilograms
			<br>
			Height: ${height} Centimeters
			`;
    } else {
			height = height/10

			document.querySelector('#dataDisplay')
			.innerHTML = `
			ID: ${data.id}
			<br>
			Weight: ${weight} Kilograms
			<br>
			Height: ${height} Meters
			`;
		}


	} catch {
		document.querySelector('.dataDisplay')
		.innerHTML = `Error, ${input} does not exist`;
	}
};
