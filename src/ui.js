// UI Modal Functions

let pendingConfirmCallback = null;

export function showAlert(message) {
    const modal = document.getElementById('generic-modal');
    const messageEl = document.getElementById('generic-modal-message');
    const buttonsEl = document.getElementById('generic-modal-buttons');
    const iconEl = document.getElementById('generic-modal-icon');
    
    if (iconEl) iconEl.innerHTML = '<i class="fa-solid fa-circle-exclamation" style="color: #f39c12;"></i>';
    if (messageEl) messageEl.textContent = message;
    if (buttonsEl) {
        buttonsEl.innerHTML = '<button id="generic-alert-ok">OK</button>';
    }
    
    const okBtn = document.getElementById('generic-alert-ok');
    if (okBtn) {
        okBtn.onclick = closeGenericModal;
    }
    
    if (modal) modal.style.display = 'block';
}

export function showConfirm(message, onConfirm, confirmText = 'Aceptar', cancelText = 'Cancelar') {
    const modal = document.getElementById('generic-modal');
    const messageEl = document.getElementById('generic-modal-message');
    const buttonsEl = document.getElementById('generic-modal-buttons');
    const iconEl = document.getElementById('generic-modal-icon');
    
    if (iconEl) iconEl.innerHTML = '<i class="fa-solid fa-circle-question" style="color: #3498db;"></i>';
    if (messageEl) messageEl.textContent = message;
    if (buttonsEl) {
        buttonsEl.innerHTML = `
            <button id="generic-confirm-cancel" style="background-color: var(--text-secondary);">${cancelText}</button>
            <button id="generic-confirm-ok">${confirmText}</button>
        `;
    }
    
    pendingConfirmCallback = onConfirm;
    
    const cancelBtn = document.getElementById('generic-confirm-cancel');
    const okBtn = document.getElementById('generic-confirm-ok');
    
    if (cancelBtn) {
        cancelBtn.onclick = closeGenericModal;
    }
    if (okBtn) {
        okBtn.onclick = confirmAction;
    }
    
    if (modal) modal.style.display = 'block';
}

export function closeGenericModal() {
    const modal = document.getElementById('generic-modal');
    if (modal) modal.style.display = 'none';
    pendingConfirmCallback = null;
}

export function confirmAction() {
    const callback = pendingConfirmCallback;
    closeGenericModal();
    if (callback) callback();
}
