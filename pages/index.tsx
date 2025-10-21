import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useAccount } from 'wagmi';
import { useWallet } from '@solana/wallet-adapter-react';
import { trpc } from '../lib/trpc';

export default function Home() {
  const { address: ethAddress } = useAccount();
  const { publicKey: solAddress } = useWallet();
  const [ethBalance, setEthBalance] = useState<string>('');
  const [solBalance, setSolBalance] = useState<string>('');

  const ethBalanceQuery = trpc.ethereum.getBalance.useQuery(
    { address: ethAddress! },
    { enabled: !!ethAddress }
  );

  const solBalanceQuery = trpc.solana.getBalance.useQuery(
    { address: solAddress?.toString()! },
    { enabled: !!solAddress }
  );

  const createEthAccount = trpc.ethereum.createAccount.useMutation();
  const createSolAccount = trpc.solana.createAccount.useMutation();

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Web3 Multi-Chain Wallet</h1>
      
      <div style={{ marginBottom: '2rem' }}>
        <h2>Ethereum</h2>
        <ConnectButton />
        {ethAddress && (
          <div style={{ marginTop: '1rem' }}>
            <p>Address: {ethAddress}</p>
            <p>Balance: {ethBalanceQuery.data?.balance || 'Loading...'}</p>
          </div>
        )}
        <button 
          onClick={() => createEthAccount.mutate()}
          style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}
        >
          Create New Account
        </button>
        {createEthAccount.data && (
          <div style={{ marginTop: '1rem', background: '#f0f0f0', padding: '1rem' }}>
            <p>New Address: {createEthAccount.data.address}</p>
            <p>Private Key: {createEthAccount.data.privateKey}</p>
          </div>
        )}
      </div>

      <div>
        <h2>Solana</h2>
        <WalletMultiButton />
        {solAddress && (
          <div style={{ marginTop: '1rem' }}>
            <p>Address: {solAddress.toString()}</p>
            <p>Balance: {solBalanceQuery.data?.balance || 'Loading...'}</p>
          </div>
        )}
        <button 
          onClick={() => createSolAccount.mutate()}
          style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}
        >
          Create New Account
        </button>
        {createSolAccount.data && (
          <div style={{ marginTop: '1rem', background: '#f0f0f0', padding: '1rem' }}>
            <p>New Address: {createSolAccount.data.address}</p>
            <p>Private Key: {JSON.stringify(createSolAccount.data.privateKey)}</p>
          </div>
        )}
      </div>
    </div>
  );
}