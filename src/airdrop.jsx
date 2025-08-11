
import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { LAMPORTS_PER_SOL } from '@solana/web3.js'
import React, { useState } from 'react'

export default function Airdrop() {

    const [amount,setAmount] = useState(0)

      const wallet = useWallet()
      const {connection} = useConnection()
      const amount_sol = 10

     async function requestAirdrop() {
        try {
          // let credit_sol = Number(amount) * LAMPORTS_PER_SOL
          // console.log(LAMPORTS_PER_SOL);
          const amount_to_transfer = Number(document.getElementById("amount_sol").value);
          await connection.requestAirdrop(wallet.publicKey, amount_to_transfer * 1000000000);
          alert(amount_to_transfer + " SOL got credited")
            
        } catch (error) {
          console.error("Airdrop failed... ",error);
          alert("Airdrop failed. Check console for details.")
          
        } 

      }
      
      
      return (
        <>

           <div>
          <input type='text' placeholder='amount' id='amount_sol'  className=' border-2' onChange={(e) => setAmount(e.target.value)}/>
          <button onClick={requestAirdrop}>Submit</button>
                      </div>
           </>
  )
}
// value={amount} onSubmit={(e) => setAmount(e.target.value)} onChange={(e) => setAmount(e.target.value)}