// 🔹 Current Date & Time (built-in Date object)
let currentDate = new Date();
console.log("Current Date & Time:", currentDate);

console.log("----------------------------");

// 🔹 Loop to generate random numbers
for (let i = 1; i <= 5; i++) {
  
  // Math.random() → random number between 0 and 1
  // Math.floor() → converts to whole number
  let randomNumber = Math.floor(Math.random() * 100);

  console.log("Random Number", i + ":", randomNumber);
}

console.log("----------------------------");

// 🔹 One extra random number (bonus)
let extraRandom = Math.floor(Math.random() * 1000);
console.log("Extra Random Number:", extraRandom);