import { Block, formatEther, Hash, PublicClient, Transaction } from "viem";
import { createHttpClient } from "../helpers/network";

const transactionDetails = document.querySelector("#transaction-details") as HTMLDivElement;

let client: PublicClient;

const initApp = () => {
    const hash = location.search.split("=")[1];
    console.log(hash);
    client = createHttpClient();
    displayTransaction(hash as Hash);
}

const displayTransaction = async (hash: Hash) => {
    const block: Block = await client.getBlock({ blockHash: hash });
    console.log(block);

    generateBlockInfo(block);

    for(let trx of block.transactions) {
        const transaction: Transaction = await client.getTransaction({hash: trx as Hash});
        generateTransactionInfo(transaction);
    }
}

const generateBlockInfo = (block: Block) => {
    let html = "";

    html = `
    <h2 id="blockNumber">Block Nummer ${block.number}</h2>
    <article class="trx-details">
    <section>
        <span>Använd Gas</span>
        <small>${block.gasUsed}</small>
    </section>
    <section>
        <span>Max gas</span>
        <small>${block.gasLimit}</small>
    </section>
    <section>
        <span>Klockslag</span>
        <small>${new Date(parseInt(((block.timestamp * 1000n) as unknown) as string)).toLocaleString()}</small>
    </section>
    <section>
        <span>Block Hash</span>
        <small>${block.hash}</small>
    </section>
    </article>`;

    transactionDetails.innerHTML = html;
}

const generateTransactionInfo = (transaction: Transaction) => {
    let html = "";

    html = `
    <h2 id="trxHash">TX Hash ${transaction.hash}</h2>
    <article class="trx-details">
    <section>
        <span>Från</span>
        <small>${transaction.from}</small>
    </section>
    <section>
        <span>Till</span>
        <small>${transaction.to}</small>
    </section>
    <section>
        <span>Använd Gas</span>
        <small>${transaction.gas}</small>
    </section>
    <section>
        <span>Värde</span>
        <small>${parseFloat(formatEther(transaction.value)).toFixed(2)} ETH</small>
    </section>
    </article>
    `

    transactionDetails.insertAdjacentHTML("beforeend", html);
}

initApp();