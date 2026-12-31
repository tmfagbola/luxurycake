import { create } from "zustand";
import type { Filter } from "@/components/exhibition/filter-tabs";

interface UiState {
  filter: Filter;
  setFilter: (filter: Filter) => void;
}

/** Exhibition filter, shared so the specialties and photo strip can jump to a category. */
export const useUiStore = create<UiState>((set) => ({
  filter: "all",
  setFilter: (filter) => set({ filter }),
}));
