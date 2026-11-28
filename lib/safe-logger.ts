type SafeMetaValue = string | number | boolean;

export function logSafeEvent(
  eventName: string,
  meta?: Record<string, SafeMetaValue>
) {
  if (process.env.NODE_ENV === "production" && !meta) {
    console.info(`[Salus] ${eventName}`);
    return;
  }
  console.info(`[Salus] ${eventName}`, meta ?? {});
}