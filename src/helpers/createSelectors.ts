import type { StoreApi, UseBoundStore } from "zustand";

type WithSelectors<S> = S extends { getState: () => infer T }
  ? S & { use: { [K in keyof T]: () => T[K] } }
  : S;

export const createSelectors = <S extends UseBoundStore<StoreApi<object>>>(
  _store: S,
) => {
  const store = _store as WithSelectors<typeof _store>;
  store.use = {} as any; // Khởi tạo tạm thời là any để tránh lỗi gán ban đầu

  for (const k of Object.keys(store.getState())) {
    // Ép kiểu dòng này để TS hiểu đây là một hàm trả về giá trị của key k
    (store.use as any)[k] = () => store((s) => s[k as keyof typeof s]);
  }

  return store;
};
