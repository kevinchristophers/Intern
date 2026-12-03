// Array of pleasant, aesthetic background colors
const colors = [
    "#F1F5F9", // Default light slate
    "#3B82F6", // Ocean Blue
    "#10B981", // Emerald Green
    "#F59E0B", // Amber Gold
    "#EC4899", // Rose Pink
    "#8B5CF6", // Purple Violet
    "#06B6D4", // Cyan
    "#14B8A6", // Teal
    "#F43F5E", // Coral Red
    "#0F172A", // Dark Slate
    "#312E81", // Deep Indigo
    "#FFE4E6", // Soft Blush
    "#E0F2FE", // Sky Mist
    "#FEF3C7"  // Warm Butter
];

const defaultColor = "#F1F5F9";
let currentIndex = 0;

// DOM Elements
const changeBtn = document.getElementById("change-color-btn");
const resetBtn = document.getElementById("reset-color-btn");
const colorCodeText = document.getElementById("color-code");
const swatches = document.querySelectorAll(".swatch");

/**
 * Updates the document body background color and updates text display.
 * @param {string} color - Hex code or CSS color string
 */
function applyBackgroundColor(color) {
    document.body.style.backgroundColor = color;
    colorCodeText.textContent = color.toUpperCase();

    // Adjust text color of the body dynamically for readability
    const isDark = checkIsDark(color);
    document.body.style.color = isDark ? "#F8FAFC" : "#1E293B";
}

/**
 * Checks whether a given hex color is considered dark or light.
 */
function checkIsDark(hex) {
    if (!hex.startsWith("#") || hex.length < 7) return false;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    // Standard relative luminance formula
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b);
    return luminance < 128;
}

// 1. Click button to cycle to the next color
changeBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % colors.length;
    applyBackgroundColor(colors[currentIndex]);
});

// 2. Click Reset button to return to the initial state
resetBtn.addEventListener("click", () => {
    currentIndex = 0;
    applyBackgroundColor(defaultColor);
});

// 3. Click individual color swatches for instant selection
swatches.forEach(swatch => {
    swatch.addEventListener("click", () => {
        const selectedColor = swatch.getAttribute("data-color");
        applyBackgroundColor(selectedColor);
    });
});
