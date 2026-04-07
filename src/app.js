const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function estimateTokens(text) {
  return Math.ceil(text.split(" ").length * 1.3);
}

rl.question("Enter Topic: ", (topic) => {

  const output = {
    instagram_caption: `🚀 ${topic} is transforming the future! Stay ahead and embrace innovation. #AI #BusinessGrowth`,
    
    linkedin_post: `${topic} is reshaping how small businesses operate. From automation to smarter decision-making, AI enables entrepreneurs to scale efficiently and compete in modern markets.`,
    
    blog_outline: [
      `Introduction to ${topic}`,
      "Benefits for small businesses",
      "Real-world use cases",
      "Challenges and solutions",
      "Future trends"
    ]
  };

  console.log("\nOutput:\n", JSON.stringify(output, null, 2));
  console.log("\nEstimated Tokens:", estimateTokens(JSON.stringify(output)));

  rl.close();
});