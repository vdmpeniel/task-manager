import { describe, test, expect, beforeEach } from 'vitest';
import { showAlert, showConfirm, closeGenericModal, confirmAction } from '../src/ui.js';

describe('ui.js', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div id="generic-modal" class="modal">
                <div class="modal-content">
                    <p id="generic-modal-message"></p>
                </div>
                <div class="modal-footer" id="generic-modal-buttons"></div>
            </div>
        `;
    });

    describe('showAlert', () => {
        test('existe la función', () => {
            expect(typeof showAlert).toBe('function');
        });

        test('no lanza error con mensaje válido', () => {
            expect(() => showAlert('Test message')).not.toThrow();
        });
    });

    describe('showConfirm', () => {
        test('existe la función', () => {
            expect(typeof showConfirm).toBe('function');
        });

        test('no lanza error con callbacks válidos', () => {
            const onConfirm = () => {};
            const onCancel = () => {};
            expect(() => showConfirm('Test?', onConfirm, 'Sí', onCancel)).not.toThrow();
        });

        test('no lanza error sin callbacks', () => {
            expect(() => showConfirm('Test?')).not.toThrow();
        });
    });

    describe('closeGenericModal', () => {
        test('existe la función', () => {
            expect(typeof closeGenericModal).toBe('function');
        });

        test('no lanza error', () => {
            expect(() => closeGenericModal()).not.toThrow();
        });
    });

    describe('confirmAction', () => {
        test('existe la función', () => {
            expect(typeof confirmAction).toBe('function');
        });

        test('no lanza error cuando no hay callback pendiente', () => {
            expect(() => confirmAction()).not.toThrow();
        });
    });
});
