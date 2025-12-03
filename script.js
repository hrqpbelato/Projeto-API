const container = document.getElementById("container")

fetch("https://rickandmortyapi.com/api/character")
    .then((res) => res.json())
    .then((data) => {
        console.log(data.results)

        data.results.forEach(elemento => {
            
            const card = document.createElement("div")

            card.className = "card"

            card.innerHTML = `
                <img src=${elemento.image} alt=${elemento.name}>

                <h2>${elemento.name}</h2>
                <p>Espécie: ${elemento.species}</p>
                <p>Gênero: ${elemento.gender}</p>
                <p>Origem: ${elemento.origin.name}</p>
                <p>Localidade: ${elemento.location.name}</p>
                <p>Status: ${elemento.status}</p>

            `

            container.appendChild(card)

        })
    })
    .catch()