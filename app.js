import fs from "fs";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { encode } from "@toon-format/toon";
import users from "./data.json" with { type: "json" };

dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error("Please set GEMINI_API_KEY in your .env file.");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// Convert to TOON
const toonData = encode(users);

// Function to count tokens
async function countTokens(text) {
  const resp = await model.countTokens({
    contents: [{ role: "user", parts: [{ text }] }],
  });
  return resp.totalTokens;
}

// Approx cost calculation
function calculateCost(tokens) {
  const pricePerToken = 0.000125; // Gemini pricing assumption
  return (tokens * pricePerToken).toFixed(4);
}

async function main(query = "Show me all users with role admin") {
  console.time("⏱ Total Execution Time");

  // System prompt with JSON
  const jsonPrompt = `
    You're an AI expert for chatting and resolving user queries for the given user data.
    User Data:
    ${JSON.stringify(users)}
  `;

  // System prompt with TOON
  const toonPrompt = `
    You're an AI expert for chatting and resolving user queries for the given user data.
    User Data (TOON format):
    ${toonData}
  `;

  console.log("🔍 Benchmarking token usage...\n");
  console.time("⏱ Token Counting Time");
  const jsonTokens = await countTokens(jsonPrompt);
  const toonTokens = await countTokens(toonPrompt);
  console.timeEnd("⏱ Token Counting Time");

  // Calculate differences
  const tokenDiffPercent = ((jsonTokens - toonTokens) / jsonTokens * 100).toFixed(2);
  const sizeDiffPercent = ((jsonPrompt.length - toonPrompt.length) / jsonPrompt.length * 100).toFixed(2);


  // Send TOON prompt to Gemini
  console.time("⏱ Gemini Response Time");
  const response = await model.generateContent(toonPrompt + "\nQuery: " + query);
  console.timeEnd("⏱ Gemini Response Time");

  console.log("\n🤖 Gemini Response:\n", response.response.text());
  console.timeEnd("⏱ Total Execution Time");

  // Display benchmark table
  console.log("\n📊 Detailed Benchmark Comparison:");
  console.table([
    {
      Format: "JSON",
      Tokens: jsonTokens,
      Cost: `$${calculateCost(jsonTokens)}`,
      PromptSize: `${jsonPrompt.length} chars`,
      DiffVsTOON: "Baseline"
    },
    {
      Format: "TOON",
      Tokens: toonTokens,
      Cost: `$${calculateCost(toonTokens)}`,
      PromptSize: `${toonPrompt.length} chars`,
      DiffVsTOON: `-${tokenDiffPercent}% tokens, -${sizeDiffPercent}% size`
    }
  ]);
}

main();



// import fs from "fs";
// import dotenv from "dotenv";
// import { GoogleGenerativeAI } from "@google/generative-ai";
// import { encode } from '@toon-format/toon'
// import users from './data.json' with { type: 'json' };

// dotenv.config();

// const API_KEY = process.env.GEMINI_API_KEY;
// if (!API_KEY) {
//   console.error("Please set GEMINI_API_KEY in your .env file.");
//   process.exit(1);
// }

// const genAI = new GoogleGenerativeAI(API_KEY);
// const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// // Convert to TOON
// const toonData = encode(users);

// // Function to count tokens
// async function countTokens(text) {
//   const resp = await model.countTokens({
//     contents: [{ role: "user", parts: [{ text }] }]
//   });
//   return resp.totalTokens;
// }

// // Approx cost calculation
// function calculateCost(tokens) {
//   const pricePerToken = 0.000125;
//   return (tokens * pricePerToken).toFixed(4);
// }

// // Main function
// async function main(query = "Show me all users with role admin") {
//   // System prompt with JSON
//   const jsonPrompt = `
//     You're an AI expert for chatting and resolving user queries for the given user data.
//     User Data:
//     ${JSON.stringify(users)}
//   `;

//   console.log('jsonPrompt',jsonPrompt )

//   // System prompt with TOON
//   const toonPrompt = `
//     You're an AI expert for chatting and resolving user queries for the given user data.
//     User Data (TOON format):
//     ${toonData}
//   `;

//   console.log(toonPrompt)

//   console.log("🔍 Benchmarking token usage...\n");
//   const jsonTokens = await countTokens(jsonPrompt);
//   const toonTokens = await countTokens(toonPrompt);

//   console.log(`JSON: ${jsonTokens} tokens | Cost: $${calculateCost(jsonTokens)}`);
//   console.log(`TOON: ${toonTokens} tokens | Cost: $${calculateCost(toonTokens)}`);
//   console.log(`Savings: ${(100 * (jsonTokens - toonTokens) / jsonTokens).toFixed(2)}%\n`);

//   // Send TOON prompt to Gemini
//   const response = await model.generateContent(toonPrompt + "\nQuery: " + query);
//   console.log("🤖 Gemini Response:\n", response.response.text());
// }

// main();