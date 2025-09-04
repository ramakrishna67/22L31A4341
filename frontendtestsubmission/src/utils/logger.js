export function logEvent(type, message, data = null) {
  const log = {
    timestamp: new Date().toISOString(),
    type,
    message,
    data,
  };
  localStorage.setItem(
    "logs",
    JSON.stringify([...(JSON.parse(localStorage.getItem("logs")) || []), log])
  );
}
