const textInput = document.getElementById("textInput");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");

const upperBtn = document.getElementById("upperBtn");
const lowerBtn = document.getElementById("lowerBtn");
const reverseBtn = document.getElementById("reverseBtn");
const clearBtn = document.getElementById("clearBtn");

/* Live update */
textInput.addEventListener("input", updateStats);

function updateStats() {
    const text = textInput.value;

    charCount.textContent = text.length;

    const words = text.trim().split(/\s+/).filter(word => word !== "");
    wordCount.textContent = words.length;
}

/* Button actions */
upperBtn.addEventListener("click", () => {
    textInput.value = textInput.value.toUpperCase();
    updateStats();
});

lowerBtn.addEventListener("click", () => {
    textInput.value = textInput.value.toLowerCase();
    updateStats();
});

reverseBtn.addEventListener("click", () => {
    textInput.value = textInput.value.split("").reverse().join("");
    updateStats();
});

clearBtn.addEventListener("click", () => {
    textInput.value = "";
    updateStats();
});