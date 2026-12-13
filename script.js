const flowerField = document.getElementById("flowerField");

const flowerColors = [
    { main: "#e87991", light: "#ffb5c6" },
    { main: "#c77dba", light: "#e8b2e0" },
    { main: "#e6a05d", light: "#ffd09a" },
    { main: "#d95c70", light: "#f49aaa" },
    { main: "#f0d5df", light: "#fff0f5" }
];

const flowerCount = 13;

for (let i = 0; i < flowerCount; i++) {
    const flower = document.createElement("div");
    flower.className = "tulip";

    const color = flowerColors[
        Math.floor(Math.random() * flowerColors.length)
    ];

    const height = Math.floor(Math.random() * 110) + 170;

    flower.style.setProperty("--height", `${height}px`);
    flower.style.setProperty("--delay", `${i * 0.18}s`);
    flower.style.setProperty("--flower-color", color.main);
    flower.style.setProperty("--flower-light", color.light);

    const stem = document.createElement("div");
    stem.className = "stem";

    const leftLeaf = document.createElement("div");
    leftLeaf.className = "leaf left";

    const rightLeaf = document.createElement("div");
    rightLeaf.className = "leaf right";

    const bloom = document.createElement("div");
    bloom.className = "bloom";

    ["left", "center", "right"].forEach(position => {
        const petal = document.createElement("div");
        petal.className = `petal ${position}`;
        bloom.appendChild(petal);
    });

    flower.append(stem, leftLeaf, rightLeaf, bloom);
    flowerField.appendChild(flower);
}

// Criar partículas flutuantes

for (let i = 0; i < 25; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";

    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${5 + Math.random() * 8}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;

    document.querySelector(".garden").appendChild(particle);
}
