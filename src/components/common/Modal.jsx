import { useEffect } from "react";
import PropTypes from "prop-types";
import Icon from "./Icon";

/**
 * Generic modal shell: backdrop, close button, scroll lock & Esc to close.
 */
const Modal = ({ open, onClose, labelledBy, children }) => {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-hidden"
      data-lenis-prevent
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white ring-1 ring-slate-200 shadow flex items-center justify-center transition-transform hover:scale-105"
          aria-label="Close"
        >
          <Icon name="close" classes="text-slate-700 text-xl" />
        </button>
        <div
          data-lenis-prevent
          className="overflow-y-auto overflow-x-hidden flex-1 min-h-0 overscroll-contain scrollbar-thin scrollbar-track-blue-50 scrollbar-thumb-blue-500 hover:scrollbar-thumb-blue-600 scrollbar-thumb-rounded-full"
        >
          {children}
        </div>
      </div>
    </div>
  );
};

Modal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  labelledBy: PropTypes.string,
  children: PropTypes.node,
};

export default Modal;
