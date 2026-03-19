// UI Modal Functions - Bootstrap Version

let pendingConfirmCallback = null;
let genericModalInstance = null;

export function showAlert(message) {
    const modal = document.getElementById('generic-modal');
    const messageEl = document.getElementById('generic-modal-message');
    const buttonsEl = document.getElementById('generic-modal-buttons');
    const iconEl = document.getElementById('generic-modal-icon');
    
    if (iconEl) iconEl.innerHTML = '<i class="fa-solid fa-circle-exclamation text-warning fa-2x"></i>';
    if (messageEl) messageEl.textContent = message;
    if (buttonsEl) {
        buttonsEl.innerHTML = '<button class="btn btn-primary" data-bs-dismiss="modal">OK</button>';
    }
    
    genericModalInstance = new bootstrap.Modal(modal);
    genericModalInstance.show();
}

export function showConfirm(message, onConfirm, confirmText = 'Aceptar', cancelText = 'Cancelar') {
    const modal = document.getElementById('generic-modal');
    const messageEl = document.getElementById('generic-modal-message');
    const buttonsEl = document.getElementById('generic-modal-buttons');
    const iconEl = document.getElementById('generic-modal-icon');
    
    if (iconEl) iconEl.innerHTML = '<i class="fa-solid fa-circle-question text-primary fa-2x"></i>';
    if (messageEl) messageEl.textContent = message;
    if (buttonsEl) {
        buttonsEl.innerHTML = `
            <button class="btn btn-secondary" data-bs-dismiss="modal">${cancelText}</button>
            <button class="btn btn-primary" id="confirm-ok-btn">${confirmText}</button>
        `;
    }
    
    pendingConfirmCallback = onConfirm;
    
    const okBtn = document.getElementById('confirm-ok-btn');
    if (okBtn) {
        okBtn.onclick = confirmAction;
    }
    
    genericModalInstance = new bootstrap.Modal(modal);
    genericModalInstance.show();
}

export function closeGenericModal() {
    if (genericModalInstance) {
        genericModalInstance.hide();
    }
    pendingConfirmCallback = null;
}

export function confirmAction() {
    const callback = pendingConfirmCallback;
    closeGenericModal();
    if (callback) callback();
}
