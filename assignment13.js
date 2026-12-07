// =========================
// Grocery Vocabulary
// =========================

const groceries = [
    {
        korean: "우유",
        pronunciation: "oo-yoo",
        english: "Milk",
        emoji: "🥛",
        hint: "You'll usually find this in the dairy aisle."
    },
    {
        korean: "사과",
        pronunciation: "sah-gwah",
        english: "Apple",
        emoji: "🍎",
        hint: "This fruit grows on trees."
    },
    {
        korean: "물",
        pronunciation: "mool",
        english: "Water",
        emoji: "💧",
        hint: "You drink this every day."
    },
    {
        korean: "빵",
        pronunciation: "bbahng",
        english: "Bread",
        emoji: "🍞",
        hint: "Many sandwiches start with this."
    },
    {
        korean: "당근",
        pronunciation: "dahng-geun",
        english: "Carrot",
        emoji: "🥕",
        hint: "A crunchy orange vegetable."
    },
    {
        korean: "계란",
        pronunciation: "gyeh-rahn",
        english: "Eggs",
        emoji: "🥚",
        hint: "Many people eat these for breakfast."
    },
    {
        korean: "바나나",
        pronunciation: "bah-nah-nah",
        english: "Banana",
        emoji: "🍌",
        hint: "A long yellow fruit."
    },
    {
        korean: "쌀",
        pronunciation: "ssahl",
        english: "Rice",
        emoji: "🍚",
        hint: "A staple food often served in a bowl."
    },
    {
        korean: "치즈",
        pronunciation: "chee-jeu",
        english: "Cheese",
        emoji: "🧀",
        hint: "Often melted on pizza."
    },
    {
        korean: "닭고기",
        pronunciation: "dahk-go-gee",
        english: "Chicken",
        emoji: "🍗",
        hint: "A common protein used in many dinners."
    }
];

// =========================
// Game Variables
// =========================

let score = 0;
let currentQuestion = 0;
let correctAnswers = 0;
let cart = [];

// =========================
// Elements
// =========================

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");

const startBtn = document.getElementById("startBtn");
const playAgainBtn = document.getElementById("playAgainBtn");

const koreanWord = document.getElementById("koreanWord");
const answerButtons = document.getElementById("answerButtons");

const scoreDisplay = document.getElementById("score");
const progressDisplay = document.getElementById("progress");

const feedback = document.getElementById("feedback");

const cartItems = document.getElementById("cartItems");

const finalScore = document.getElementById("finalScore");
const finalCart = document.getElementById("finalCart");
const endMessage = document.getElementById("endMessage");

const girlImage = document.getElementById("girlImage");
const characterMood = document.getElementById("characterMood");

// =========================
// Initial State
// =========================

gameScreen.style.display = "none";
endScreen.style.display = "none";

// =========================
// Event Listeners
// =========================

startBtn.addEventListener("click", startGame);

playAgainBtn.addEventListener("click", startGame);

// =========================
// Start Game
// =========================

function startGame() {

    score = 0;
    correctAnswers = 0;
    currentQuestion = 0;

    cart = [];

    updateScore();
    updateCart();

    startScreen.style.display = "none";
    gameScreen.style.display = "block";
    endScreen.style.display = "none";

    displayQuestion();
}

// =========================
// Display Question
// =========================

function displayQuestion() {

    const currentItem = groceries[currentQuestion];

   const hintText =
    document.getElementById("hintText");

hintText.innerHTML = `
    <strong>${currentItem.korean}</strong><br>
    "${currentItem.pronunciation}"<br><br>
    ${currentItem.hint}
`;

    koreanWord.textContent = currentItem.korean;

    progressDisplay.textContent =
        `${currentQuestion + 1}/${groceries.length}`;

    feedback.textContent =
        "Choose the correct ingredient.";

    girlImage.src =
        "images/girl-thinking.png";

    characterMood.textContent =
        "Hmm... what does this say?";

    createAnswerButtons(currentItem);
}

// =========================
// Create Answer Buttons
// =========================

function createAnswerButtons(correctItem) {

    answerButtons.innerHTML = "";

    let options = [correctItem];

    while (options.length < 4) {

        const randomItem =
            groceries[Math.floor(Math.random() * groceries.length)];

        const duplicate =
            options.some(item =>
                item.english === randomItem.english
            );

        if (!duplicate) {
            options.push(randomItem);
        }
    }

    options.sort(() => Math.random() - 0.5);

    options.forEach(option => {

        const button =
            document.createElement("button");

        button.classList.add("answerBtn");

        button.textContent =
            `${option.emoji} ${option.english}`;

        button.addEventListener("click", () => {

            checkAnswer(option, correctItem);

        });

        answerButtons.appendChild(button);
    });
}

// =========================
// Check Answer
// =========================

function checkAnswer(selected, correct) {

    const buttons =
        document.querySelectorAll(".answerBtn");

    buttons.forEach(button => {

        button.disabled = true;

    });

    if (selected.english === correct.english) {

        score += 10;

        correctAnswers++;

        cart.push(correct.emoji);

        updateScore();
        updateCart();

        girlImage.src =
            "images/girl-happy.png";

        characterMood.textContent =
            "I remembered!";

        feedback.textContent =
            `✅ Correct! ${correct.korean} means ${correct.english}.`;

    }
    else {

        girlImage.src =
            "images/girl-sad.png";

        characterMood.textContent =
            "Oh no...";

        feedback.textContent =
            `❌ Not quite! ${correct.korean} means ${correct.english}.`;

    }

    setTimeout(() => {

        currentQuestion++;

        if (currentQuestion >= groceries.length) {

            endGame();

        }
        else {

            displayQuestion();

        }

    }, 1500);
}

// =========================
// Update Score
// =========================

function updateScore() {

    scoreDisplay.textContent = score;

}

// =========================
// Update Cart
// =========================

function updateCart() {

    cartItems.innerHTML = "";

    cart.forEach(item => {

        const span =
            document.createElement("span");

        span.textContent = item + " ";

        cartItems.appendChild(span);

    });

}

// =========================
// End Game
// =========================

function endGame() {

    gameScreen.style.display = "none";

    endScreen.style.display = "block";

    finalScore.textContent =
        `${correctAnswers}/${groceries.length}`;

    finalCart.textContent =
        cart.join(" ");

    if (correctAnswers === groceries.length) {

        endMessage.textContent =
            "🎉 Amazing! You found every item on Halmoni's list and dinner is ready!";

    }
    else if (correctAnswers >= 7) {

        endMessage.textContent =
            "🌸 Great job! You found most of Halmoni's groceries and dinner can still be made!";

    }
    else if (correctAnswers >= 4) {

        endMessage.textContent =
            "💜 Nice effort! Some groceries were found, but Halmoni still needs a few more ingredients.";

    }
    else {

        endMessage.textContent =
            "🌱 Keep practicing! Korean grocery shopping is tricky, but Halmoni believes in you.";

    }

}

// =========================
// Safety Check
// =========================

updateScore();
updateCart();