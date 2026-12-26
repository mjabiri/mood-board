document.addEventListener("DOMContentLoaded", () => {

    const moodColours = {
        happy: "skyblue", angry: "crimson",
        peaceful: "peachpuff", shy: "pink",
        sad: "gray", bored: "lightgray",
        anxious: "orange", calm: "lightgreen",
        scared: "purple", energetic: "gold", 
    };

    //Return an emoji based on mood text
    function getMoodEmoji(mood) {
        const m = mood.toLowerCase();

        if (m.includes("happy")) return "😊";
        if (m.includes("sad")) return "😢";
        if (m.includes("angry")) return "😡";
        if (m.includes("tired")) return "😴";
        if (m.includes("excited")) return "🤩";
        if (m.includes("peaceful") || m.includes("calm")) return "😌";
        if (m.includes("shy")) return "🙈";
        if (m.includes("anxious") || m.includes("stressed")) return "😰";
        if (m.includes("scared")) return "😱";

        return "🧠"; //default
    }
    

const form = document.getElementById("moodForm");
const input = document.getElementById("moodInput");
const board = document.getElementById("moodBoard");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // Stop page reload
    
    //creating new mood item
    const mood = input.value.trim();
    if (mood === "") return;

    //styling section
    const moodItem = document.createElement("div");
    moodItem.textContent = `${getMoodEmoji(mood)} ${mood}`;


    // assign colour to mood
    moodItem.style.backgroundColor = moodColours[mood.toLowerCase()] || "#9ac9da";


    //adding items to the board
    moodItem.style.padding = "10px";
    moodItem.style.border = "1px solid #ccc";

    //Action when user clicks the button
    moodItem.addEventListener("click", () => {
        moodItem.remove();  //removing items
    });

    //Mouse hover effect
    moodItem.addEventListener("mouseover", () => {
        moodItem.style.backgroundColor = "#000000";
        moodItem.style.color = "#ffffff";
    });

    moodItem.addEventListener("mouseout", () => {
        const color = moodColours[mood.toLowerCase()] || "#9ac9da";
        moodItem.style.backgroundColor = color;
        moodItem.style.color = "";
    });

    board.appendChild(moodItem);
    input.value = "";   //clear user input
    });

// Surprise mood function----------------

document.addEventListener("keydown", (e) => { //identifies the event
    if (e.code === "Space") {
        if (e.target === input && input.value.trim() !== "") return; //lets you type moods with spaces
        e.preventDefault(); //prevents scrolling - learned the hardway

        const Surprises = ["Happy", "Angry", "Peaceful", "Shy", "Sad", "bored", "Anxious", "Calm", "Scared", "Energetic"];
        const randomMood = Surprises[Math.floor(Math.random() * Surprises.length)];

        const moodItem = document.createElement("div");
        moodItem.textContent = `${getMoodEmoji(randomMood)} ${randomMood}`;;

        const color = moodColours[randomMood.toLowerCase()] || "#9ac9da";
        moodItem.style.backgroundColor = color;

        moodItem.style.padding = "10px";
        moodItem.style.border = "1px solid";

        moodItem.addEventListener("click", () => moodItem.remove()); //click to remove

        moodItem.addEventListener("mouseover", () => {  //hover highlight
            moodItem.style.backgroundColor = "#000000";
            moodItem.style.color = "#ffffff";
        });
        
        moodItem.addEventListener("mouseout", () => {
            moodItem.style.backgroundColor = color;
            moodItem.style.color = "";
        });

        board.appendChild(moodItem);
        }
    });
});