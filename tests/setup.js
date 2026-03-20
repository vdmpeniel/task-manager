import { localStorageMock, resetLocalStorage } from './mocks/localStorage.js';
import { materializeMock, createModalMock } from './mocks/materialize.js';

beforeEach(() => {
    resetLocalStorage();
    global.localStorage = localStorageMock;
    global.M = materializeMock;
    
    document.body.innerHTML = '';
    document.body.className = '';
    
    global.M.Modal.getInstance = () => createModalMock();
});

afterEach(() => {
    delete global.M.Modal.getInstance;
});
