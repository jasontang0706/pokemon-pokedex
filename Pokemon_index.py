# Jason Tang
# Date
# Pokemon_Index.py

# ---------------External Libraries---------------
import requests

# ---------------Variables and Constants---------------
base_url = "https://pokeapi.co/api/v2/"

# ---------------Classes---------------

# ---------------Functions---------------

def get_pokemon(name):
    url = f"{base_url}/pokemon/{name}"
    response = requests.get(url)

    if response.status_code == 200:
        pokemon_data = response.json()
        return pokemon_data
 
    else:
        print(f"Failed to retrieve data {response.status_code}")

def main():
    while True:
        pokemon_name = input('What Pokemon would you like to research? ')
        pokemon_info = get_pokemon(pokemon_name)

        if pokemon_info: 
            print(f"Name: {pokemon_info["name"].capitalize()}")
            print(f"Id Number: {pokemon_info["id"]}")
            print(f"Weight: {pokemon_info["weight"]}")
            print(f"Height: {pokemon_info["height"]}")
# ---------------Body---------------
if __name__ == "__main__":
    main()
