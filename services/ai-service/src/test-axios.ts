import "dotenv/config";
import axios from "axios";

async function main() {
  try {
    const response = await axios.post(
      `${process.env.DASHSCOPE_BASE_URL}/chat/completions`,
      {
        model: process.env.DASHSCOPE_MODEL,
        messages: [
          {
            role: "user",
            content: "Say hello."
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.DASHSCOPE_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log(response.data);
  } catch (err: any) {
    console.error("STATUS:", err.response?.status);
    console.error("DATA:", err.response?.data);
    console.error(err.message);
  }
}

main();