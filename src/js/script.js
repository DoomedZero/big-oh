import { bubbleSortSteps, selectionSortSteps } from "./sorting.js";

const arrInput = document.getElementById("array-input");
const sortMethod = document.getElementById("sort-method");
const sortButton = document.getElementById("sort-button");

const container = document.getElementById("container");
const title = document.getElementById("sort-title");
const description = document.getElementById("step-description");

const progress = document.getElementById("step-progress");
const playButton = document.getElementById("play-step");

const prevButton = document.getElementById("prev-step");
const nextButton = document.getElementById("next-step");

let steps = [];
let currentStep = 0;
let isPlaying = false;
let playTimer;

function generateSteps(arr) {

    if (sortMethod.value === "bubble") {
        return bubbleSortSteps([...arr]);
    }

    return selectionSortSteps([...arr]);
}

function renderStep() {

    const step = steps[currentStep];

    if (!step) return;

    container.innerHTML = "";

    const row = document.createElement("div");
    row.classList.add("array-row");

    step.array.forEach((number, index) => {

        const square = document.createElement("div");
        square.classList.add("square");
        square.textContent = number;

        if (step.sorted.includes(index)) {
            square.classList.add("sorted");
        }
        else if (step.swapped && step.comparing.includes(index)) {
            square.classList.add("swapping");
        }
        else if (step.minimum === index) {
            square.classList.add("minimum");
        }
        else if (step.comparing.includes(index)) {
            square.classList.add("comparing");
        }

        row.appendChild(square);
    });

    container.appendChild(row);

    description.textContent = step.description;
    progress.value = currentStep;
}
function setStep(index) {

    if (!steps.length) return;

    currentStep = Math.max(0, Math.min(index, steps.length - 1));

    renderStep();
}

function pause() {

    isPlaying = false;
    clearTimeout(playTimer);

    playButton.textContent = "▶";
}

function play() {

    if (isPlaying || !steps.length) return;

    if (currentStep === steps.length - 1) {
        setStep(0);
    }

    isPlaying = true;
    playButton.textContent = "Ⅱ";

    function advance() {

        if (!isPlaying) return;

        if (currentStep === steps.length - 1) {
            pause();
            return;
        }

        setStep(currentStep + 1);

        playTimer = setTimeout(advance, 600);
    }

    playTimer = setTimeout(advance, 600);
}

sortButton.addEventListener("click", () => {

    const arr = arrInput.value
        .split(",")
        .map(num => Number(num.trim()));

    if (!arrInput.value.trim() || arr.some(num => !Number.isFinite(num))) {
        alert("Enter a valid array!");
        return;
    }

    pause();

    steps = generateSteps(arr);
    currentStep = 0;

    title.textContent = sortMethod.options[sortMethod.selectedIndex].text;

    progress.max = steps.length - 1;

    setStep(0);
});

playButton.addEventListener("click", () => {

    if (isPlaying) {
        pause();
    } else {
        play();
    }

});

prevButton.addEventListener("click", () => {
    pause();
    setStep(currentStep - 1);
});

nextButton.addEventListener("click", () => {
    pause();
    setStep(currentStep + 1);
});

progress.addEventListener("input", () => {
    pause();
    setStep(Number(progress.value));
});

arrInput.value = "64, 34, 25, 12, 22, 11, 90, 5";
