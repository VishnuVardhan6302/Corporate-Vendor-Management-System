import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

// Shared open/close behaviour for the header dropdowns
// (notification panel and profile menu):
// - closes on outside click, Escape, or page change
// - remembers where the trigger is so phones can show a full-width panel
const useHeaderDropdown = ({ onOpen } = {}) => {
  const location = useLocation();
  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [panelTop, setPanelTop] = useState(76);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const handleClick = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("touchstart", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("touchstart", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const toggle = useCallback(() => {
    if (!open) {
      onOpen?.();

      const trigger = triggerRef.current?.getBoundingClientRect();
      if (trigger) setPanelTop(Math.round(trigger.bottom + 12));
    }

    setOpen((previous) => !previous);
  }, [open, onOpen]);

  const close = useCallback(() => setOpen(false), []);

  return { open, toggle, close, wrapperRef, triggerRef, panelTop };
};

export default useHeaderDropdown;
