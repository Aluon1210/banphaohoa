export function emailRecipients() {
  return [...new Set((process.env.QUOTE_EMAIL_TO ?? "").split(",").map((value) => value.trim()).filter(Boolean))];
}

export async function sendZaloNotification(message: string) {
  const token = process.env.ZALO_BOT_TOKEN?.trim();
  const chatIds = [...new Set((process.env.ZALO_CHAT_ID ?? "").split(",").map((value) => value.trim()).filter(Boolean))];
  if (!token || chatIds.length === 0) {
    console.error("Zalo Bot notification skipped: ZALO_BOT_TOKEN or ZALO_CHAT_ID is missing.");
    return;
  }

  await Promise.all(chatIds.map(async (chatId, index) => {
    try {
      const response = await fetch(`https://bot-api.zaloplatforms.com/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error_code?: number } | null;
      if (!response.ok || !result?.ok) {
        const code = typeof result?.error_code === "number" ? `, API error ${result.error_code}` : "";
        console.error(`Zalo Bot notification failed for recipient ${index + 1}: HTTP ${response.status}${code}.`);
      }
    } catch (error) {
      const kind = error instanceof Error && error.name === "TimeoutError" ? "timeout" : "connection error";
      console.error(`Zalo Bot notification failed for recipient ${index + 1}: ${kind}.`);
    }
  }));
}
