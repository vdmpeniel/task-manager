// Main Entry Point
import './styles.css';
import { TaskManagerApp } from './app.js';
import { showAlert, showConfirm, closeGenericModal, confirmAction } from './ui.js';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    window.app = new TaskManagerApp();
    
    // Expose modal functions globally for onclick handlers
    window.showAlert = showAlert;
    window.showConfirm = showConfirm;
    window.closeGenericModal = closeGenericModal;
    window.confirmAction = confirmAction;
});
