// UI Modal Functions - Materialize Version

let pendingConfirmCallback = null;
let pendingCancelCallback = null;
let genericModalInstance = null;

export function showAlert(message) {
    const modal = document.getElementById('generic-modal');
    const messageEl = document.getElementById('generic-modal-message');
    const buttonsEl = document.getElementById('generic-modal-buttons');
    const iconEl = document.getElementById('generic-modal-icon');
    
    if (iconEl) iconEl.innerHTML = '<i class="fa-solid fa-circle-exclamation yellow-text text-darken-2 fa-3x"></i>';
    if (messageEl) messageEl.textContent = message;
    if (buttonsEl) {
        buttonsEl.innerHTML = '<a href="#!" class="modal-close waves-effect waves-green btn">OK</a>';
    }
    
    if (genericModalInstance) {
        genericModalInstance.destroy();
    }
    genericModalInstance = M.Modal.init(modal, {
        dismissible: true,
        inDuration: 250,
        outDuration: 250
    });
    genericModalInstance.open();
}

export function showConfirm(message, onConfirm, confirmText = 'Aceptar', onCancel = null) {
    const modal = document.getElementById('generic-modal');
    const messageEl = document.getElementById('generic-modal-message');
    const buttonsEl = document.getElementById('generic-modal-buttons');
    const iconEl = document.getElementById('generic-modal-icon');
    
    pendingConfirmCallback = onConfirm;
    pendingCancelCallback = onCancel;
    
    if (iconEl) iconEl.innerHTML = '<i class="fa-solid fa-circle-question blue-text fa-3x"></i>';
    if (messageEl) messageEl.textContent = message;
    if (buttonsEl) {
        buttonsEl.innerHTML = `
            <a href="#!" class="modal-close waves-effect waves-red btn grey" id="confirm-cancel-btn">Cancelar</a>
            <a href="#!" class="waves-effect waves-green btn" id="confirm-ok-btn">${confirmText}</a>
        `;
    }
    
    const okBtn = document.getElementById('confirm-ok-btn');
    if (okBtn) {
        okBtn.onclick = confirmAction;
    }
    
    if (genericModalInstance) {
        genericModalInstance.destroy();
    }
    genericModalInstance = M.Modal.init(modal, {
        dismissible: true,
        inDuration: 250,
        outDuration: 250,
        onCloseEnd: () => {
            if (pendingCancelCallback && !pendingConfirmCallback) {
                const cb = pendingCancelCallback;
                pendingCancelCallback = null;
                cb();
            }
            pendingConfirmCallback = null;
        }
    });
    
    genericModalInstance.open();
}

export function closeGenericModal() {
    if (genericModalInstance) {
        genericModalInstance.close();
    }
    pendingConfirmCallback = null;
}

export function confirmAction() {
    const callback = pendingConfirmCallback;
    pendingConfirmCallback = null;
    closeGenericModal();
    if (callback) callback();
}
