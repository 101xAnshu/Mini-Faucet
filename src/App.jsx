import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import {
  WalletDisconnectButton,
  WalletModalProvider,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";
import "@solana/wallet-adapter-react-ui/styles.css";
import Airdrop from "./Airdrop";

function App() {
  const rpcUrl = import.meta.env.VITE_ALCHEMY_RPC_URL;

  return (
    <ConnectionProvider endpoint={rpcUrl}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
            <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md space-y-4">
              <div className="flex justify-center space-x-2">
                <WalletMultiButton />
                <WalletDisconnectButton />
              </div>
              <h1 className="text-2xl font-bold text-gray-800 text-center mt-4">
                Enter Airdrop Amount
              </h1>
              <Airdrop />
            </div>
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}

export default App;
