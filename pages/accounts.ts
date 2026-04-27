import { PublicClient, Address, formatEther, isAddress } from "viem";
import { createHttpClient } from "../helpers/network";


const form = document.querySelector("#balance-form") as HTMLFormElement;
const balanceInput = document.querySelector("#address") as HTMLInputElement;
const displayBalance = document.querySelector("#display-balance") as HTMLDivElement;

let client: PublicClient;

const initApp = () => {
    client = createHttpClient();
}

const createBalanceDisplay = async (e: SubmitEvent) => {
    e.preventDefault();

    const address = balanceInput.value.trim();

    if(!isAddress(address)) {
        displayBalance.innerText = "Ogiltig address, prova igen.";
        return;
    }
    try {
        const balance = await client.getBalance({
            address: address as Address,
        })
        displayBalance.innerText = `Aktuellt Saldo ${parseFloat(formatEther(balance)).toFixed(2)} ETH`;

    } catch (error) {
        console.error(error);
    }
}

initApp();

form.addEventListener("submit", createBalanceDisplay);