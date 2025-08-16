import { useState } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { motion } from "motion/react";
import CustomToast from "./components/CustomToast";
import ReactDOM from "react-dom";

function Airdrop() {
  const wallet = useWallet();
  const { connection } = useConnection();
  const [isLoading, setIsLoading] = useState(false);

  const [toastMessage, setToastMessage] = useState(null);
  const [toastIdCounter, setToastIdCounter] = useState(0);

  const showToast = (message, type) => {
    const newId = toastIdCounter + 1;
    setToastIdCounter(newId);
    setToastMessage({ id: newId, message, type });
  };

  const dismissToast = (idToDismiss) => {
    setToastMessage((prevToast) =>
      prevToast && prevToast.id === idToDismiss ? null : prevToast
    );
  };

  async function sendAirdropToUser() {
    setIsLoading(true);
    dismissToast(toastMessage?.id);

    try {
      const amountInput = document.getElementById("airdropAmount");
      const amount = parseFloat(amountInput.value);

      if (isNaN(amount) || amount <= 0) {
        showToast("Please enter a valid amount (greater than 0).", "error");
        return;
      }
      const lamportsAmount = amount * LAMPORTS_PER_SOL;

      if (!wallet.publicKey) {
        showToast("Please connect your wallet first.", "error");
        return;
      }

      const currentLoadingToastId = toastIdCounter + 1;
      showToast(`Requesting ${amount} SOL airdrop...`, "loading");

      await connection.requestAirdrop(wallet.publicKey, lamportsAmount);

      showToast(`${amount} SOL airdropped successfully!`, "success");
      amountInput.value = "";
    } catch (error) {
      console.error("Airdrop failed:", error);
      showToast(`Airdrop failed: ${error.message || "Unknown error"}`, "error");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="flex flex-col space-y-4 mt-4"
    >
      <input
        id="airdropAmount"
        type="number"
        placeholder="Amount of SOL (e.g., 1)"
        className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
      />
      <button
        onClick={sendAirdropToUser}
        className="w-full py-3 px-6 bg-violet-500 text-white font-semibold rounded-xl hover:bg-violet-600 focus:outline-none transition-all duration-200 shadow-lg flex items-center justify-center relative"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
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
            Requesting...
          </>
        ) : (
          "Request Airdrop"
        )}
      </button>

      {toastMessage &&
        ReactDOM.createPortal(
          <CustomToast
            id={toastMessage.id}
            message={toastMessage.message}
            type={toastMessage.type}
            onDismiss={dismissToast}
          />,
          document.getElementById("toast-portal")
        )}
    </motion.div>
  );
}

export default Airdrop;
