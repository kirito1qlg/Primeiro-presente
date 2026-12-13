const flowerField = document.getElementById("flowerField");

// Cores das tulipas
const flowerColors = [
    {
        main: "#e87991",
        light: "#ffb5c6"
    },
    {
        main: "#c77dba",
        light: "#e8b2e0"
    },
    {
        main: "#e6a05d",
        light: "#ffd09a"
    },
    {
        main: "#d95c70",
        light: "#f49aaa"
    },
    {
        main: "#f0d5df",
        light: "#fff0f5"
    }
];

// Quantidade de tulipas
const flowerCount = 13;

// Criar tulipas
for (let i = 0; i < flowerCount; i++) {

    const flower = document.createElement("div");
    flower.classList.add("tulip");

    // Escolher cor aleatória
    const color = flowerColors[
        Math.floor(Math.random() * flowerColors.length)
    ];

    // Altura aleatória
    const height = Math.floor(Math.random() * 110) + 170;

    // Movimento independente
    const delay = Math.random() * 3;

    flower.style.setProperty("--height", `${height}px`);
    flower.style.setProperty("--delay", `${delay}s`);
    flower.style.setProperty("--flower-color", color.main);
    flower.style.setProperty("--flower-light", color.light);

    // Criar caule
    const stem = document.createElement("div");
    stem.classList.add("stem");

    // Criar folhas
    const leftLeaf = document.createElement("div");
    leftLeaf.classList.add("leaf", "left");

    const rightLeaf = document.createElement("div");
    rightLeaf.classList.add("leaf", "right");

    // Criar cabeça da tulipa
    const bloom = document.createElement("div");
    bloom.classList.add("bloom");

    // Criar pétalas
    const leftPetal = document.createElement("div");
    leftPetal.classList.add("petal", "left");

    const centerPetal = document.createElement("div");
    centerPetal.classList.add("petal", "center");

    const rightPetal = document.createElement("div");
    rightPetal.classList.add("petal", "right");

    // Montar flor
    bloom.appendChild(leftPetal);
    bloom.appendChild(centerPetal);
    bloom.appendChild(rightPetal);

    flower.appendChild(stem);
    flower.appendChild(leftLeaf);
    flower.appendChild(rightLeaf);
    flower.appendChild(bloom);

    // Adicionar ao jardim
    flowerField.appendChild(flower);
}
