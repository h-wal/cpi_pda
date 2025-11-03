import { Keypair, Connection, LAMPORTS_PER_SOL, Transaction, SystemProgram, sendAndConfirmTransaction } from "@solana/web3.js";

const payer = new Keypair;
const dataAccount = new Keypair;

const connection = new Connection("http://127.0.0.1:8899", "confirmed")

const airDropSignature = await connection.requestAirdrop(
    payer.publicKey, 
    5*LAMPORTS_PER_SOL
);

await connection.confirmTransaction(airDropSignature);

const balance = await connection.getBalance(payer.publicKey)

const space = 8;
const rentLamports = await connection.getMinimumBalanceForRentExemption(space);

const createAccountTransaction = new Transaction().add(
    SystemProgram.createAccount({
        fromPubkey: payer.publicKey,
        newAccountPubkey: dataAccount.publicKey,
        lamports: rentLamports,
        space,
        programId: SystemProgram.programId
    })
);

const createAccountSignature = await sendAndConfirmTransaction(
    connection,
    createAccountTransaction,
    [payer, dataAccount]
);

console.log(createAccountSignature)
