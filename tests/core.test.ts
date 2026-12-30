import { expect, it } from "vitest";
import { health } from "../src/main/ipc/health";
import { pages, useNavigation } from "../src/renderer/src/stores/navigation";
it("returns health to the main frame", () =>
  expect(health(true)).toEqual({ status: "ok" }));
it("rejects unexpected senders", () =>
  expect(() => health(false)).toThrow("Unexpected IPC sender"));
it("opens the dashboard and switches pages", () => {
  expect(useNavigation.getState().page).toBe("Dashboard");
  for (const page of pages) {
    useNavigation.getState().select(page);
    expect(useNavigation.getState().page).toBe(page);
  }
});
