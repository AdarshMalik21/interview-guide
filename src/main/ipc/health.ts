import type { Health } from "../../shared/types";
export function health(trusted: boolean): Health {
  if (!trusted) throw new Error("Unexpected IPC sender");
  return { status: "ok" };
}
