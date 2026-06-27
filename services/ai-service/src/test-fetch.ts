import "dotenv/config";

async function main() {
  console.log("Testing Node fetch...");

  try {
    const response = await fetch(
      `${process.env.DASHSCOPE_BASE_URL}/models`,
      {
        headers: {
          Authorization: `Bearer ${process.env.DASHSCOPE_API_KEY}`,
        },
      }
    );

    console.log("STATUS:", response.status);
    console.log(await response.text());
  } catch (err) {
    console.error(err);
  }
}

main();