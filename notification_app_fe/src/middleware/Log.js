const TOKEN = import.meta.env.VITE_AUTH_TOKEN;

export async function Log(stack, level, pkg, message) {
  try {
    const response = await fetch(
      "http://4.224.186.213/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify({
          stack,
          level,
          package: pkg,
          message,
        }),
      },
    );

    const data = await response.json();
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}
