import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchOverlay = ({ isOpen, onClose }: SearchOverlayProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const timeout = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 350);

      return () => window.clearTimeout(timeout);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label="Product search"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            className="search-overlay__content"
            initial={{ y: -25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -15, opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="search-overlay__top">
              <span>ORVÉN</span>

              <button
                type="button"
                className="search-overlay__close"
                aria-label="Close search"
                onClick={onClose}
              >
                <span />
                <span />
              </button>
            </div>

            <div className="search-overlay__main">
              <span className="search-overlay__eyebrow">
                DISCOVER YOUR TIMEPIECE
              </span>

              <form
                className="search-overlay__form"
                onSubmit={(event) => event.preventDefault()}
              >
                <input
                  ref={inputRef}
                  type="search"
                  placeholder="Search watches..."
                  aria-label="Search watches"
                />

                <button type="submit" aria-label="Submit search">
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    aria-hidden="true"
                  >
                    <circle cx="10.8" cy="10.8" r="6.5" />
                    <path d="m16 16 4.5 4.5" />
                  </svg>
                </button>
              </form>

              <div className="search-overlay__suggestions">
                <span>POPULAR CATEGORIES</span>

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      inputRef.current!.value = "Diver Watches";
                      inputRef.current?.focus();
                    }}
                  >
                    Diver Watches
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      inputRef.current!.value = "Chronographs";
                      inputRef.current?.focus();
                    }}
                  >
                    Chronographs
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      inputRef.current!.value = "Limited Editions";
                      inputRef.current?.focus();
                    }}
                  >
                    Limited Editions
                  </button>
                </div>
              </div>
            </div>

            <div className="search-overlay__bottom">
              <span>THE ART OF TIMELESS DESIGN</span>
              <span>© 2026 ORVÉN</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;
