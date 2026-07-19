const prompt = require("prompt-sync")({ sigint: true });

// Trivia questions stored in an array of objects
const questions = [
  {
    question: "What is the capital of France?",
    options: ["1) Berlin", "2) Madrid", "3) Paris", "4) Rome"],
    answer: 3
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["1) Earth", "2) Mars", "3) Jupiter", "4) Venus"],
    answer: 2
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: ["1) Charles Dickens", "2) William Shakespeare", "3) Mark Twain", "4) Jane Austen"],
    answer: 2
  }
];

// Function to start the game
function startGame() {
  console.log("🎉 Welcome to the Trivia Game!");
  console.log("You have 30 seconds to finish the quiz.\n");

  let score = 0;
  let startTime = Date.now();
  let timeLimit = 30000; // 30 seconds

  // Loop through questions
  for (let i = 0; i < questions.length; i++) {
    let elapsed = Date.now() - startTime;
    if (elapsed >= timeLimit) {
      console.log("\n⏰ Time's up!");
      break;
    }

    let q = questions[i];
    console.log(`Q${i + 1}: ${q.question}`);
    q.options.forEach(opt => console.log(opt));

    let answer = parseInt(prompt("Your answer (1-4): "));

    if (answer === q.answer) {
      console.log("✅ Correct!\n");
      score++;
    } else {
      console.log("❌ Incorrect!\n");
    }
  }

  console.log(`🎮 Game Over! Your score: ${score}/${questions.length}`);
}

// Run the game
startGame();
