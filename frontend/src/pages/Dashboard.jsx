
import { useState } from 'react';
import axios from 'axios';

function Dashboard() {

  const [wallet, setWallet] = useState('');
  const [block, setBlock] = useState('');
  const [date, setDate] = useState(''); 


  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);


  const handleFetchTransactions = async () => {
    if (!wallet || !block) {
      setError('Please enter a wallet address and block number!');
      return;
    }
    setError('');
    setLoading(true);

    try {
    
      const response = await axios.get(`http://localhost:5001/transactions`, {
        params: {
          wallet,
          block,
        },
      });
      setTransactions(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch transactions!');
    } finally {
      setLoading(false);
    }
  };

 
  const handleFetchBalanceAtDate = async () => {
    if (!wallet || !date) {
      setError('Please enter a wallet and a date!');
      return;
    }
    setError('');
    setLoading(true);

    try {

      const response = await axios.get(`http://localhost:5000/balance`, {
        params: {
          wallet,
          date,
        },
      });
      const balance = response.data.balance; 
      alert(`Balance at ${date} = ${balance} ETH`);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch balance at date!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <h2 className="page-title">Ethereum Transactions Crawler</h2>

      {/* Inputs */}
      <div className="inputs-section">
        <div className="input-group">
          <label>Wallet Address</label>
          <input
            type="text"
            placeholder="0x1234..."
            value={wallet}
            onChange={(e) => setWallet(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Start Block</label>
          <input
            type="number"
            placeholder="9000000"
            value={block}
            onChange={(e) => setBlock(e.target.value)}
          />
        </div>

        <button onClick={handleFetchTransactions} disabled={loading}>
          {loading ? 'Loading...' : 'Fetch Transactions'}
        </button>
      </div>


      <div className="inputs-section" style={{ marginTop: '1rem' }}>
        <div className="input-group">
          <label>Date (YYYY-MM-DD)</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <button onClick={handleFetchBalanceAtDate} disabled={loading}>
          {loading ? 'Loading...' : 'Get Balance at Date'}
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}


      <div className="transactions-list" style={{ marginTop: '2rem' }}>
        <h3>Transactions</h3>
        {transactions.map((tx) => (
          <div key={tx.hash} className="transaction-card">
            <p>Hash: {tx.hash}</p>
            <p>From: {tx.from}</p>
            <p>To: {tx.to}</p>
            <p>Value: {tx.value} ETH</p>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
