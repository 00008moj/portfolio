const projectContainer = document.querySelector(".project-container");

const projects = [
  {
    link: "https://rentadriver.vercel.app/",
    image: "images/rentadriver.png",
    name: "RentADriver",
    description:
      "A fictional Rent A Driver website created for practice purposes. It is a front-end project and does not provide real booking services",
  },
  {
    link: "https://getweather-virid.vercel.app/",
    image: "images/getweather.png",
    name: "GetWeather",
    description:
      "A minimal weather dashboard that displays real-time weather conditions, temperature, humidity, wind speed, and feels-like temperatures for any city",
  },
  {
    link: "https://tantado-rosy.vercel.app/",
    image: "images/tantado.png",
    name: "Tantado",
    description:
      "Tantado is a simple to-do list app that lets you add, check off, and delete tasks to keep your tasks organized.",
  },
  {
    link: "https://pokemon-search-nu-woad.vercel.app/",
    image: "images/pokemon-search.png",
    name: "Search Pokemon",
    description:
      "Search any Pokemon and view its sprite, ID, type, height, weight, and base experience. Hover over or click the sprite to reveal its shiny form",
  },
  {
    link: "https://sinong-unggoy.vercel.app/",
    image: "images/su.png",
    name: "Sinong Unggoy?",
    description:
      "It is a Filipino-inspired Rock, Paper, Scissors game named after the Pinoy chant 'Jack-en-poy, hali-hali-hoy, sinumang matalo, siya ang unggoy'",
  },
  {
    link: "https://roll-a-dice-one.vercel.app/",
    image: "images/rolldice.png",
    name: "Dice Roller",
    description: "Rolls a random number of dice and displays the results",
  },
  {
    link: "https://calcu-steel-six.vercel.app/",
    image: "images/calcu.png",
    name: "Calculator",
    description: "A calculator",
  },
  {
    link: "https://contemp.vercel.app/",
    image: "images/contemp.png",
    name: "Contemp",
    description: "Converts different temperatures",
  },
];

let projectsHTML = "";

projects.forEach(project => {
  projectsHTML += `
        <div class="project-reveal">
            <a href="${project.link}" target="_blank">
                <div class="project-card">
                <img src="${project.image}" />
                <h1>${project.name}</h1>
                <p>${project.description}</p>
                </div>
            </a>
        </div>`;
});


projectContainer.innerHTML = projectsHTML;