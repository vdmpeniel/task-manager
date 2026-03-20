let store = {};

export const localStorageMock = {
    getItem: (key) => {
        return store[key] !== undefined ? store[key] : null;
    },
    setItem: (key, value) => {
        store[key] = String(value);
    },
    removeItem: (key) => {
        delete store[key];
    },
    clear: () => {
        store = {};
    }
};

export function resetLocalStorage() {
    store = {};
}
