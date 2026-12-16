
// =====================================
// 1. THEN AND NOW
// =====================================

function changeEra(era) {

    const title = document.getElementById("eraTitle");
    const description = document.getElementById("eraDescription");
    const label = document.getElementById("eraLabel");
    const image = document.getElementById("templeImage");

    if (era === "then") {

        label.textContent = "THEN — HISTORICAL ERA";

        title.textContent = "The Chola Legacy";

        description.textContent =
            "The Brihadeeswarar Temple was commissioned by Rajaraja Chola I and completed in the early eleventh century.";

        image.style.filter = "sepia(55%)";

    } else {

        label.textContent = "NOW — PRESENT DAY";

        title.textContent = "A Living Heritage";

        description.textContent =
            "Today, the Brihadeeswarar Temple remains a remarkable heritage monument and a UNESCO World Heritage Site.";

        image.style.filter = "none";
    }
}



// =====================================
// 2. TREASURE HUNT QUESTIONS
// =====================================

const clues = [

    {
        title: "The King's Monument",

        question:
            "Which Chola king commissioned the Brihadeeswarar Temple?",

        answers: [
            "rajaraja",
            "rajaraja chola",
            "rajaraja cholan",
            "rajaraja chola i"
        ]
    },

    {
        title: "The Southern Capital",

        question:
            "Which Chola king founded Gangaikonda Cholapuram?",

        answers: [
            "rajendra",
            "rajendra chola",
            "rajendra cholan",
            "rajendra chola i"
        ]
    },

    {
        title: "The Sacred River",

        question:
            "Which river flows near Srirangam?",

        answers: [
            "cauvery",
            "kaveri",
            "cauvery river",
            "kaveri river"
        ]
    },

    {
        title: "The Cosmic Dance",

        question:
            "What is the dancing form of Lord Shiva worshipped at Chidambaram called?",

        answers: [
            "nataraja",
            "natarajar",
            "lord nataraja"
        ]
    }

];


// Current question number

let currentClue = 0;


// Prevents double submission

let answerLocked = false;


// =====================================
// 3. DISPLAY THE QUESTION
// =====================================

function showClue() {

    const number = document.getElementById("clueNumber");
    const title = document.getElementById("clueTitle");
    const question = document.getElementById("clueQuestion");
    const input = document.getElementById("clueAnswer");
    const result = document.getElementById("clueResult");
    const button = document.getElementById("submitAnswer");

    number.textContent =
        "CLUE 0" + (currentClue + 1) + " / 04";

    title.textContent =
        clues[currentClue].title;

    question.textContent =
        clues[currentClue].question;

    input.value = "";

    input.style.display = "block";

    button.style.display = "block";

    result.textContent = "";

    answerLocked = false;

    input.focus();
}



// =====================================
// 4. CHECK THE ANSWER
// =====================================

function checkClue() {

    if (answerLocked) {
        return;
    }

    const input = document.getElementById("clueAnswer");

    const result = document.getElementById("clueResult");

    // Convert answer to lowercase and remove extra spaces

    const userAnswer = input.value
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

    // Empty answer check

    if (userAnswer === "") {

        result.textContent = "Please enter your answer!";

        return;
    }

    // Get correct answers for current question

    const correctAnswers = clues[currentClue].answers;

    // Check answer

    if (correctAnswers.includes(userAnswer)) {

        answerLocked = true;

        result.textContent =
            "Correct! Destination unlocked!";

        // Increase question number

        currentClue++;

        // Update progress bar

        const percentage =
            (currentClue / clues.length) * 100;

        document.getElementById("progressBar").style.width =
            percentage + "%";

        document.getElementById("progressText").textContent =
            currentClue + " / 4 DESTINATIONS UNLOCKED";


        // Move to next question or show final message

        setTimeout(function () {

            if (currentClue < clues.length) {

                showClue();

            } else {

                showFinalMessage();

            }

        }, 1200);

    } else {

        result.textContent =
            "Not quite! Try again. Think carefully.";
    }
}



// =====================================
// 5. FINAL TREASURE MESSAGE
// =====================================

function showFinalMessage() {

    document.getElementById("clueNumber").textContent =
        "EXPEDITION COMPLETED";

    document.getElementById("clueTitle").textContent =
        "The Heritage Treasure Is Yours!";

    document.getElementById("clueQuestion").textContent =
        "Congratulations! You have solved all four historical clues and completed your journey through Tamil Nadu's heritage.";

    document.getElementById("clueAnswer").style.display =
        "none";

    document.getElementById("submitAnswer").style.display =
        "none";

    document.getElementById("clueResult").textContent =
        "✦ THE LOST TEMPLE CODE HAS BEEN UNLOCKED! ✦";
}



// =====================================
// 6. START THE WEBSITE FUNCTIONS
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // Show first quiz question

    showClue();

    // Allow Enter key to submit an answer

    const input = document.getElementById("clueAnswer");

    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            checkClue();

        }

    });

});
