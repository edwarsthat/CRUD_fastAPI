import { create } from "zustand";

type SessionStore = {
    token: string | null;
    user: string | null;
    id: number | null;
    isAuthenticated: boolean;
    setInitialData: (token: string | null, user: string | null, id: number | null) => void;
}

const useSessionStore = create<SessionStore>((set) => ({
    token: null,
    user: null,
    id: null,
    isAuthenticated: false,
    setInitialData: (token, user, id) => set({ token, user, id, isAuthenticated: true }),
}))

export default useSessionStore;