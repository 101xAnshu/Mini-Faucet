import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";

function Airdrop() {
  const wallet = useWallet();
  const { connection } = useConnection();
  async function sendAirdropToUser() {
    const amount = parseFloat(document.getElementById("airdropAmount").value);
    const lamportsAmount = amount * LAMPORTS_PER_SOL;
    console.log(lamportsAmount);

    await connection.requestAirdrop(wallet.publicKey, lamportsAmount);
    alert("airdropped sol");
  }

  return (
    <div className="flex flex-col space-y-4 mt-4">
      <input
        id="airdropAmount"
        type="text"
        placeholder="Amount"
        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none"
      ></input>
      <button
        onClick={sendAirdropToUser}
        className="w-full py-3 px-6 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 focus:outline-none"
      >
        Send Airdrop
      </button>
    </div>
  );
}

export default Airdrop;
