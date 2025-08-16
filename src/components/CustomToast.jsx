import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const toastColors = {
  success: "bg-green-600",
  error: "bg-red-600",
  loading: "bg-blue-600",
};

const CustomToast = ({ message, type, id, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (type !== "loading") {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => onDismiss(id), 500);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [type, id, onDismiss]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          className={`fixed inset-x-0 bottom-4 mx-auto p-4 rounded-lg shadow-xl text-white max-w-sm w-full z-50 flex items-center justify-center space-x-3 ${toastColors[type]}`}
          role="alert"
        >
          {type === "loading" && (
            <svg
              className="animate-spin h-5 w-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          )}
          <span>{message}</span>
          <button
            onClick={() => {
              setIsVisible(false);
              setTimeout(() => onDismiss(id), 300);
            }}
            className="ml-auto text-white focus:outline-none"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CustomToast;
