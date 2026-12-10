const routes = [
    {
        routeName: "Little Boulder",
        difficulty: "Easy",
        age: "Children",
        imageUrl: "images/route-1.jpg"
    },
    {
        routeName: "The Garden Wall",
        difficulty: "Easy",
        age: "Children",
        imageUrl: "images/route-3.jpg"
    },
    {
        routeName: "The SCP-106",
        difficulty: "Easy",
        age: "Any",
        imageUrl: "images/route-2.jpg"
    },
    {
        routeName: "The Red Block",
        difficulty: "Intermediate",
        age: "Any",
        imageUrl: "images/route-4.jpg"
    },
    {
        routeName: "The Average Joe",
        difficulty: "Intermediate",
        age: "Any",
        imageUrl: "images/route-5.jpg"
    },
    {
        routeName: "The Pointy Rock",
        difficulty: "Intermediate",
        age: "Adults",
        imageUrl: "images/route-6.jpg"
    },
    {
        routeName: "The Don't Let Yourself Down",
        difficulty: "Hard",
        age: "Adults",
        imageUrl: "images/route-7.jpg"
    },
    {
        routeName: "The You'll Never Make It",
        difficulty: "Hard",
        age: "Adults",
        imageUrl: "images/route-8.jpg"
    },
    {
        routeName: "Speed Wall",
        difficulty: "Hard",
        age: "Any",
        imageUrl: "images/route-9.jpg"
    },
];

const allButton = document.querySelector("#allButton");
const beginnerButton = document.querySelector("#beginnerButton");
const intermediateButton = document.querySelector("#intermediateButton");
const hardButton = document.querySelector("#hardButton");
const routesContainer = document.querySelector(".routesContainer");

allButton.addEventListener("click", () => {
    createRouteCard(routes);
})

beginnerButton.addEventListener("click", () => {
    createRouteCard(routes.filter((route) => {
        const difficulty = route.difficulty;
        return difficulty == "Easy";
    }));
})

intermediateButton.addEventListener("click", () => {
    createRouteCard(routes.filter((route) => {
        const difficulty = route.difficulty;
        return difficulty == "Intermediate";
    }));
})

hardButton.addEventListener("click", () => {
    createRouteCard(routes.filter((route) => {
        const difficulty = route.difficulty;
        return difficulty == "Hard";
    }));
})


const favoriteRoutes = new Set(JSON.parse(localStorage.getItem("myFavoriteRoutes") || "[]"));
createRouteCard(routes);

function createRouteCard(routesArray) {
    routesContainer.innerHTML = "";
    routesArray.forEach((route) => {
        const card = document.createElement("section");
        card.classList.add("route-card");

        card.innerHTML = `
        <p class="route-name">${route.routeName}</p>
        <p><span>Difficulty:</span> ${route.difficulty}</p>
        <p><span>Age:</span> ${route.age}</p>
        <img src="${route.imageUrl}" alt="Route ${route.routeName}" loading="lazy">
        `;

        routesContainer.append(card);


        const favoriteButton = document.createElement("button");
        favoriteButton.classList.add("favorite-button");
        favoriteButton.textContent = favoriteRoutes.has(route.routeName)
            ? "Remove favorite"
            : "Add favorite";

        favoriteButton.addEventListener("click", () => {
            if (favoriteRoutes.has(route.routeName)) {
                favoriteRoutes.delete(route.routeName);
                favoriteButton.textContent = "Add favorite";
            } else {
                favoriteRoutes.add(route.routeName);
                favoriteButton.textContent = "Remove favorite";
            }

            localStorage.setItem("myFavoriteRoutes", JSON.stringify([...favoriteRoutes]));

        });

        card.append(favoriteButton)
    });
}


const favoritesButton = document.querySelector("#favoritesButton");

favoritesButton.addEventListener("click", () => {
    createRouteCard(routes.filter((route) => favoriteRoutes.has(route.routeName))
    );
});