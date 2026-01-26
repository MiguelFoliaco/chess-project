import { create } from "zustand";


export type historyType = {
    from: string,
    to: string,
    piece: string,
    color: 'w' | 'b'
}

type State = {
    history: historyType[],
    addHistory: (history: historyType) => void,
    resetHistory: () => void,
    getLastItem: () => historyType
    getTwoLastItem: () => historyType[]
}


export const useHistory = create<State>((set, get) => ({
    history: [],
    addHistory: (history) => {
        set(state => ({
            history: state.history.concat(history)
        }))
    },
    resetHistory: () => set({ history: [] }),
    getLastItem: () => get().history[get().history.length - 1],
    getTwoLastItem: () => get().history.slice(-2),
}))