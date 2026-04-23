import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

// Định nghĩa kiểu dữ liệu cho sân
interface Pitch {
  id: number;
  name: string;
  status: "available" | "booked";
  settings: {
    price: number;
    isVip: boolean;
  };
}

interface PitchState {
  pitches: Pitch[];
  // Actions
  addPitch: (newPitch: Pitch) => void;
  toggleStatus: (id: number) => void;
  updatePrice: (id: number, newPrice: number) => void;
  getTotalVipPitches: () => number; // Dùng get ở đây
}

export const usePitchStore = create<PitchState>()(
  immer((set, get) => ({
    pitches: [
      {
        id: 1,
        name: "Sân A1",
        status: "available",
        settings: { price: 200, isVip: true },
      },
    ],

    // 1. Dùng SET + IMMER: Thay đổi giá trị cực sâu mà không cần spread (...)
    updatePrice: (id, newPrice) =>
      set((state) => {
        const pitch = state.pitches.find((p) => p.id === id);
        if (pitch) {
          pitch.settings.price = newPrice;
        }
      }),

    // 2. Dùng SET + IMMER với Array
    addPitch: (newPitch) =>
      set((state) => {
        state.pitches.push(newPitch);
      }),

    toggleStatus: (id) =>
      set((state) => {
        const pitch = state.pitches.find((p) => p.id === id);
        if (pitch) {
          pitch.status = pitch.status === "available" ? "booked" : "available";
        }
      }),

    // 3. Dùng GET: Lấy giá trị hiện tại để tính toán logic hoặc trả về dữ liệu
    getTotalVipPitches: () => {
      const allPitches = get().pitches; // Truy cập state hiện tại
      return allPitches.filter((p) => p.settings.isVip).length;
    },
  })),
);
