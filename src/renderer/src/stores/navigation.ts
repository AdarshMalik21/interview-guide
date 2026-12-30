import { create } from "zustand";
export const pages = [
  "Dashboard",
  "Live Session",
  "Knowledge Base",
  "Settings",
] as const;
type Page = (typeof pages)[number];
export const useNavigation = create<{
  page: Page;
  select: (page: Page) => void;
}>((set) => ({ page: "Dashboard", select: (page) => set({ page }) }));
