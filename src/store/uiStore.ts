import { create } from "zustand";

type State = {
  menuOpen: boolean;
  cartOpen: boolean;
  voiceOpen: boolean;
  chatOpen: boolean;
  setMenu: (v: boolean) => void;
  setCart: (v: boolean) => void;
  setVoice: (v: boolean) => void;
  setChat: (v: boolean) => void;
};

export const useUiStore = create<State>((set) => ({
  menuOpen: false,
  cartOpen: false,
  voiceOpen: false,
  chatOpen: false,
  setMenu: (v) => set({ menuOpen: v }),
  setCart: (v) => set({ cartOpen: v }),
  setVoice: (v) => set({ voiceOpen: v }),
  setChat: (v) => set({ chatOpen: v }),
}));
