document.addEventListener("DOMContentLoaded", () => {
    const linksElement = document.getElementById('links')
    const infoElement = document.getElementById('infos')

    // Dynamically create links
    for (let i = 1; i <= 10; i++) {
        linksElement.innerHTML += `<a href="#" class="planet-link" data-id="${i}">${i}</a> `
    }

    // Event delegation: handle all clicks on the links container
    linksElement.addEventListener('click', (e) => {
        // Only handle clicks on links with the class 'planet-link'
        if (e.target && e.target.classList.contains('planet-link')) {
            e.preventDefault()
            const planetId = e.target.getAttribute('data-id')
            grabPlanetInfo(planetId)
        }
    })

    function grabPlanetInfo(i) {
        fetch(`https://swapi.dev/api/planets/${i}`)
            .then((response) => response.json())
            .then((planetData) => {
                const name = planetData.name
                console.log(name)
                
                infoElement.innerHTML = `<h3>${name}</h3>`
                infoElement.innerHTML += `<p>Climate: ${planetData.climate}</p>`
                infoElement.innerHTML += `<p>Population: ${planetData.population}</p>`
                infoElement.innerHTML += `<p>Appears in ${planetData.films.length} film(s).</p>`
            })
    }
})