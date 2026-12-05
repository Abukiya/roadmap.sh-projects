const userName = process.argv[2];

if (!userName) {
  console.log("Please provide a name.");
} else {
  console.log(`Hello, ${userName}!`);
}
