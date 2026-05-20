

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, answer => resolve(answer.trim())));
}

async function startGame() {
  console.log("\nWelcome to the Text Adventure!\n");
  console.log("Choose your adventure:");
  console.log("1. The Haunted House");
  console.log("2. Space Mission\n");

  const choice = await ask("> ");

  if (choice === '1') {
    await hauntedHouse();
  } else if (choice === '2') {
    await spaceMission();
  } else {
    console.log("Invalid choice. Try again.");
    await startGame();
  }
}

// Adventure 1
async function hauntedHouse() {
  console.log("\nYou enter a creepy haunted house...");
  console.log("Do you go upstairs or into the basement?");
  console.log("1. Upstairs");
  console.log("2. Basement\n");

  const choice1 = await ask("> ");

  if (choice1 === '1') {
    console.log("\nUpstairs you find a locked door.");
    console.log("Do you pick the lock or kick it down?");
    console.log("1. Pick lock");
    console.log("2. Kick door\n");

    const choice2 = await ask("> ");

    if (choice2 === '1') {
      console.log("\nYou quietly open the door and find treasure. You win!");
    } else {
      console.log("\nThe noise attracts ghosts... You lose!");
    }

  } else if (choice1 === '2') {
    console.log("\nIn the basement it's dark.");
    console.log("Do you light a match or walk blindly?");
    console.log("1. Light match");
    console.log("2. Walk blindly\n");

    const choice2 = await ask("> ");

    if (choice2 === '1') {
      console.log("\nYou scare away a monster and escape. You win!");
    } else {
      console.log("\nYou fall into a pit... You lose!");
    }
  } else {
    console.log("Invalid choice.");
  }

  endGame();
}

// Adventure 2
async function spaceMission() {
  console.log("\nYou are on a space mission...");
  console.log("Do you explore a planet or fix the ship?");
  console.log("1. Explore planet");
  console.log("2. Fix ship\n");

  const choice1 = await ask("> ");

  if (choice1 === '1') {
    console.log("\nThe planet has strange life.");
    console.log("Do you approach or observe from distance?");
    console.log("1. Approach");
    console.log("2. Observe\n");

    const choice2 = await ask("> ");

    if (choice2 === '1') {
      console.log("\nAliens greet you peacefully. You win!");
    } else {
      console.log("\nYou miss a great opportunity. Mission fails.");
    }

  } else if (choice1 === '2') {
    console.log("\nThe ship needs a part replaced.");
    console.log("Do you improvise or call for help?");
    console.log("1. Improvise");
    console.log("2. Call for help\n");

    const choice2 = await ask("> ");

    if (choice2 === '1') {
      console.log("\nYour fix works! You return home safely. You win!");
    } else {
      console.log("\nHelp arrives too late. You lose!");
    }
  } else {
    console.log("Invalid choice.");
  }

  endGame();
}

function endGame() {
  console.log("\nThanks for playing!");
  rl.close();
}

startGame();