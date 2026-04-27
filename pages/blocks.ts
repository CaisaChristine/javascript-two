import { PublicClient, formatEther } from "viem";
import { createHttpClient } from "../helpers/network";
import { createElement, createTextElement } from "../helpers/dom";

const blockList = document.querySelector("#list") as HTMLDivElement;
const balanceHeader = document.querySelector("#balance") as HTMLHeadingElement;

let client: PublicClient;

const initApp = () => {
    client = createHttpClient();

    getBalance("0xb4C8c944346717f91E9CFd8Df22fB57809dEf71a");
    listBlocks();
}

export const getBalance = async (address: any) => {
    const balance = await client.getBalance({address: address});
    balanceHeader.innerText = `Aktuellt Saldo ${parseFloat(formatEther(balance)).toFixed(2)} ETH`;
}

const listBlocks = async () => {
    const blocks = await client.getBlockNumber();

    for (let i = blocks; i >= 0; i--) {
        const block = await client.getBlock({blockNumber: i});

        const div = createElement("div");
        div.classList.add("section");
        div.appendChild(createTextElement("div", block.number.toString()));
        div.appendChild(createTextElement("div", block.hash));
        div.appendChild(createTextElement("div", new Date(parseInt(((block.timestamp * 1000n) as unknown) as string)).toLocaleString()));

        const button = createElement("a");
        button.innerText = "Detaljer";
        button.classList.add("btn");
        button.style.width = "100px";
        (button as HTMLAnchorElement).href = `./transaction.html?hash=${block.hash}`;

        div.appendChild(button);
        blockList.appendChild(div);
    }
}


initApp();
