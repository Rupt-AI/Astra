import "dotenv/config";
import OpenAI from "openai";

console.log("===== TEST START =====");

console.log("API KEY EXISTS:", !!process.env.DASHSCOPE_API_KEY);
console.log("BASE URL:", process.env.DASHSCOPE_BASE_URL);
console.log("MODEL:", process.env.DASHSCOPE_MODEL);

async function main() {
  console.log("Creating client...");

  const client = new OpenAI({
    apiKey: process.env.DASHSCOPE_API_KEY!,
    baseURL: process.env.DASHSCOPE_BASE_URL!,
  });

  console.log("Client created.");

  try {
    console.log("Sending request...");

    const response = await client.chat.completions.create({
      model: process.env.DASHSCOPE_MODEL!,
      messages: [
        {
          role: "user",
          content: "Say hello.",
        },
      ],
    });

    console.log("SUCCESS!");
    console.dir(response, { depth: null });
  } catch (err: any) {
    console.log("ERROR!");
    console.error(err);
  }
}

main()
  .then(() => console.log("DONE"))
  .catch((err) => {
    console.error("UNCAUGHT ERROR");
    console.error(err);
  });