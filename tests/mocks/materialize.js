export const materializeMock = {
    Tabs: {
        init: () => ({ destroy: () => {} })
    },
    Sidenav: {
        init: () => ({ destroy: () => {} })
    },
    Modal: {
        init: () => ({ open: () => {}, close: () => {}, destroy: () => {} })
    },
    FormSelect: {
        init: () => ({ destroy: () => {} })
    }
};

export function createModalMock() {
    return {
        open: jest.fn(),
        close: jest.fn(),
        destroy: jest.fn()
    };
}
