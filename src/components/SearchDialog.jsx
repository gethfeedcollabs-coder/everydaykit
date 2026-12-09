import { useEffect, useRef } from 'react';
import SearchCombobox from './SearchCombobox.jsx';

// The search pop-up opened from the header button, or with Ctrl/⌘ + K or "/".
export default function SearchDialog({ open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="search-dialog"
      aria-label="Search tools"
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose(); // click on the dark backdrop
      }}
    >
      {open && <SearchCombobox variant="dialog" autoFocus onNavigate={onClose} onEscape={onClose} />}
    </dialog>
  );
}
