import { AppError } from "@/utils/errors";

export async function withLatency<T>(factory: () => T, options: { min?: number; key?: string } = {}) {
  const delay = options.min ?? 280;
  await new Promise((resolve) => setTimeout(resolve, delay));
  if (options.key?.toLowerCase().includes("[fail-network]")) throw new AppError("NETWORK_ERROR");
  if (options.key?.toLowerCase().includes("[fail-timeout]")) throw new AppError("TIMEOUT");
  return factory();
}
