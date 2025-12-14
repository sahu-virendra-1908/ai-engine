export const logger = {
  info: (msg: string, data?: unknown) =>
    console.log(`[INFO] ${msg}`, data || ""),
};
