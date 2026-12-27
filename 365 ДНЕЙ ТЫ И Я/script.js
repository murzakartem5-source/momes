
/* =================================
   365 ДНЕЙ. ТЫ И Я.
   ОСНОВНАЯ ЛОГИКА САЙТА
================================= */

// Элементы первого экрана
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");
const intro = document.querySelector(".intro");

// Элементы заставки
const filmIntro = document.getElementById("filmIntro");
const startStory = document.getElementById("startStory");

// Элементы фильма
const memories = document.getElementById("memories");
const memoryImage = document.getElementById("memoryImage");
const memoryVideo = document.getElementById("memoryVideo");
const memoryCaption = document.getElementById("memoryCaption");
const memoryCounter = document.getElementById("memoryCounter");
const nextMemoryButton = document.getElementById("nextMemory");
const backgroundMusic = document.getElementById("backgroundMusic");

// Элементы финальной сцены
const finalScene = document.getElementById("finalScene");
const finalHeart = document.getElementById("finalHeart");
const finalBoat = document.getElementById("finalBoat");
const finalWords = document.getElementById("finalWords");

// =================================
// 1. ОТКРЫТИЕ КОНВЕРТА
// =================================

let letterOpened = false;

function openLetter() {
    if (letterOpened) return;

    letterOpened = true;

    envelope.classList.add("opened");
    intro.classList.add("letter-opened");

    openButton.textContent = "Письмо открыто";
    openButton.disabled = true;

    setTimeout(() => {
        filmIntro.classList.add("active");
    }, 3000);
}

openButton.addEventListener("click", openLetter);
envelope.addEventListener("click", openLetter);


// =================================
// 2. СПИСОК ВОСПОМИНАНИЙ
// =================================

const memoriesList = [

   

    {
        file: "МЫ ЕЩЕ С ТОБОЙ НЕ ВСТРЕЧАЛИСЬ НО Я УЖЕ ЗНАЛ ЧТО Я БУДУ  НАЗЫВАТЬ ТЕБЯ ПРИНЦЕСОЙ.jpg",
        caption: "МЫ ЕЩЕ С ТОБОЙ НЕ ВСТРЕЧАЛИСЬ НО Я УЖЕ ЗНАЛ ЧТО Я БУДУ НАЗЫВАТЬ ТЕБЯ ПРИНЦЕСОЙ 👑"
    },

    {
        file: "НИКОГДА В ЖИЗНИ ЭТИМ НЕ ЗАНИМАЛСЯ НО В МОЕЙ ЖИЗНИ ПОЯВИЛАСЬ ТЫ.jpg",
        caption: "Никогда в жизни этим не занимался но в моей жизни появилась ты ❤️"
    },

    {
        file: "НУ ТУТ Я ПОЗНАКОМИЛ ТЕБЯ СО СВОЕЙ ЕЩЕ ОДНОЙ ЖИНКОЙ.jpg",
        caption: "НУ ТУТ Я ПОЗНАКОМИЛ ТЕБЯ СО СВОЕЙ ЕЩЕ ОДНОЙ ЖИНКОЙ"
    },

    {
        file: "ПРОСТО МОЯ ЛЮБИМАЯ.jpg",
        caption: "Просто моя любимая 😍"
    },

    {
        file: "РАДИ ТЕБЯ СТАРАЛСЯ ВСПОМИНАЛ ТЕХНОЛОГИЮ С НАЧАЛКИ.jpg",
        caption: "РАДИ ТЕБЯ СТАРАЛСЯ ВСПОМИНАЛ ТЕХНОЛОГИЮ С НАЧАЛКИ"
    },

    {
        file: "ТВОЯ КРАСОТА ОСЛЕПЛЯЕТ.jpg",
        caption: "Твоя красотка ослепляет ❤️‍🩹💯"
    },

    {
        file: "ТЕПЛЫЙ ВЕЧЕР И ЧЕЛОВЕК С КОТОРЫМ МОЖНО БЫТЬ МОБОЙ ВОТ ОНО СЧАСТЬЕ.jpg",
        caption: "Теплый вечер и человек с которым можно быть собой вот оно счастье 😀🤍"
    },

    {
        file: "ТЫ + Я ХОРОШИЙ ВЕЧЕР.jpg",
        caption: "Ты + я хороший вечер 🥴🫠🥴"
    },

    {
        file: "ЦВЕТОК РЯДОМ С ЦВЕТКОМ.jpg",
        caption: "ЦВЕТОК РЯДОМ С ЦВЕТКОМ 🌸"
    },

    {
        file: "ЭТА ФОТКА МНЕ ПРЯМ ОЧЕНЬ НРАВИТЬСЯ ТЫ ТУТ СЛИШКОМ МИЛАЯ.jpg",
        caption: "Эта фотка мне прям очень нравится ты тут слишком милая  🥰"
    },

    {
        file: "Я ЭКСПОНАТ ТЫ МОЙ ФАНАТ.jpg",
        caption: "Я экспонат ты мой фанат 🫶🏼👌🏻"
    },

    {
        file: "AqBoJ0i5u-UIgDKxKfUNFLUFssHTwZ0v7cfkekMxkqj2s8e1cSgepfqplLo9Kmz-069EHFH_LJIoYx4IzcKk1GYQ.jpg"
    
        
    },

    {
        file: "H8RsAqyEWSAYZlxwqwX5zCanELmIhsBK3nVTU2689mThHCROVODjChTBmvNVNBSlCIf5viHEIQ39xTcN86Uh27gon-pIwQ.jpg"

    },

    {
        file: "i8AW7kAHE15-A6CUTHzqBWC0FxpdKTjo1CRl5k1xQYl4OiM7q-0qbdKu_IKYnX-v4BbA9r_l-dFEwXyZfULaMJjrSnE6Jg.jpg"
    },

    {
        file: "TL0XpQyrb4W9WRhdo9pqAGN3sV9PZ6Qu6NriJvnNsUC_7dgkQDN5kdD8SNrbWP1hS7mwQTFJpcuRL6cqHUMrb-3p.jpg"
    },

    {
        file: "ЛЮБЛЮ ТЕБЕ ДЕЛАТЬ МОЗГИ.mp4",
        caption: "Ну тут просто надпись люблю тебе делать мозги 🧠",
        type: "video"
    }

];


// =================================
// 3. ПЕРЕМЕШИВАНИЕ
// =================================

function shuffleMemories(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

let shuffledMemories = shuffleMemories(memoriesList);
let currentMemory = 0;


// =================================
// 4. АНИМАЦИЯ КАДРОВ
// =================================

function animateMemory(element) {
    const effects = [
        [
            { opacity: 0, transform: "scale(0.85)" },
            { opacity: 1, transform: "scale(1)" }
        ],
        [
            { opacity: 0, transform: "translateX(70px)" },
            { opacity: 1, transform: "translateX(0)" }
        ],
        [
            { opacity: 0, transform: "translateY(50px)" },
            { opacity: 1, transform: "translateY(0)" }
        ],
        [
            { opacity: 0, transform: "scale(1.15)" },
            { opacity: 1, transform: "scale(1)" }
        ],
        [
            { opacity: 0, transform: "translateX(-70px) scale(0.95)" },
            { opacity: 1, transform: "translateX(0) scale(1)" }
        ]
    ];

    const randomEffect =
        effects[Math.floor(Math.random() * effects.length)];

    element.getAnimations().forEach(animation => animation.cancel());

    element.animate(randomEffect, {
        duration: 900,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both"
    });
}


// =================================
// 5. ПОКАЗ ВОСПОМИНАНИЙ
// =================================

function showMemory() {

    if (currentMemory >= shuffledMemories.length) {
        return;
    }

    const memory = shuffledMemories[currentMemory];

    memoryCounter.textContent =
        String(currentMemory + 1).padStart(2, "0") +
        " / " +
        shuffledMemories.length;

    memoryCaption.textContent = memory.caption || "";

    if (memory.type === "video") {

        memoryImage.hidden = true;

        memoryVideo.hidden = false;
        memoryVideo.src = "media/" + memory.file;

        memoryVideo.load();

        animateMemory(memoryVideo);

        memoryVideo.play().catch(() => {});

    } else {

        memoryVideo.pause();
        memoryVideo.removeAttribute("src");

        memoryVideo.hidden = true;

        memoryImage.hidden = false;
        memoryImage.src = "media/" + memory.file;

        animateMemory(memoryImage);

    }
}


// =================================
// 6. ПЕРЕХОД К СЛЕДУЮЩЕМУ КАДРУ
// =================================
function startFinalScene() {
    memories.classList.remove("active");
    finalScene.classList.add("active");

    finalHeart.classList.add("heart-transform");

    setTimeout(() => {
        finalHeart.style.opacity = "0";
        finalBoat.classList.add("boat-sail");
    }, 2000);

    setTimeout(() => {
        finalWords.classList.add("show");
    }, 5000);
}
function nextMemory() {

    if (currentMemory >= shuffledMemories.length) {
        return;
    }

    currentMemory++;

   if (currentMemory >= shuffledMemories.length) {
    startFinalScene();
    return;
}

    showMemory();
}

nextMemoryButton.addEventListener("click", nextMemory);


// =================================
// 7. ЗАПУСК ФИЛЬМА
// =================================

startStory.addEventListener("click", () => {

    filmIntro.classList.remove("active");

    memories.classList.add("active");

    backgroundMusic.volume = 0.45;

    backgroundMusic.play().catch(() => {
        console.log("Музыку можно запустить после взаимодействия.");
    });

    currentMemory = 0;

    showMemory();

});


// =================================
// 8. ПАРЯЩИЕ СЕРДЦА И ЧАСТИЦЫ
// =================================

const hearts = document.querySelector(".hearts");
const stars = document.querySelector(".stars");

for (let i = 0; i < 18; i++) {

    const heart = document.createElement("span");

    heart.textContent = "♥";
    heart.className = "heart";

    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDelay = Math.random() * 12 + "s";
    heart.style.animationDuration = 8 + Math.random() * 10 + "s";

    hearts.appendChild(heart);

}

for (let i = 0; i < 35; i++) {

    const star = document.createElement("span");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 5 + "s";

    stars.appendChild(star);

}

