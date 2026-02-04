const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const main = document.getElementById("main");
const result = document.getElementById("result");

const noMessages = [
    "Are you sure?",
    "Really sure?",
    "Think again",
    "Please?",
    "Come on…",
    "Don’t break my heart",
    "Just say yes",
    "Last chance"
];

let noIndex = 0;
let yesScale = 1;

noBtn.addEventListener("click", () => {
    yesScale += 0.18;
    yesBtn.style.transform = `scale(${yesScale})`;

    if (noIndex < noMessages.length) {
        noBtn.textContent = noMessages[noIndex++];
    } else {
        noBtn.textContent = "...";
    }
});

yesBtn.addEventListener("click", () => {
    main.classList.remove("active");

    setTimeout(() => {
        result.classList.add("active");
    }, 250);
});
