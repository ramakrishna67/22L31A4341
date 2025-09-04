const LOGGING_API_URL = "http://20.244.56.144/evaluation-service/logs";

async function Log(stack, level, pkg, message) {
  const payload = {
    stack: stack,
    level: level,
    package: pkg,
    message: message,
    timestamp: new Date().toISOString(), // helps debugging later
  };

  try {
    await fetch(LOGGING_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    console.error("Failed to send log:", err);
  }
}

export default { Log };
