
import { Link } from 'react-router-dom';

function TransactionCard({ transaction }) {
  return (
    <div className="transaction-card">
      <p>Hash: {transaction.hash}</p>
      <p>Amount: {transaction.amount}</p>
      <Link to={`/transaction/${transaction.id}`} className="details-button">
        View Details
      </Link>
    </div>
  );
}

export default TransactionCard; 
