import { createPublicClient, http, formatEther } from "viem";
import { mainnet, sepolia } from "viem/chains";

const url = import.meta.env.VITE_BASE_URL;

const initApp = async () => {
    const client = createPublicClient({
        chain: sepolia,
        transport: http(url)
    })

    const currentBlock = await client.getBlockNumber();
    console.log(currentBlock);

    const balance = await client.getBalance({ address: "0x00000000219ab540356cBB839Cbe05303d7705Fa"});
    console.log(balance);
    console.log(formatEther(balance));

    const blockNumber = await client.getBlockNumber();
    console.log(blockNumber);

    const block = await client.getBlock();
    console.log(block);

    const transactions = block.transactions;
    console.log(transactions.length);

    const trxCount = await client.getTransactionCount({ address: "0x00000000219ab540356cBB839Cbe05303d7705Fa"});
    console.log(trxCount);
}

initApp();