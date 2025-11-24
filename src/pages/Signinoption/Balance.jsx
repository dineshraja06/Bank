import axios from 'axios';
import { useState } from 'react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Card from '../../components/Card';

function Balance() {
  const [account, setAccount] = useState("");
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkbalance = async () => {
    if (!account) {
      alert("Please enter an account number");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:5003/balance?account=${account}`);
      setBalance(response.data.balance);
    } catch (error) {
      console.error("Error fetching balance:", error);
      setBalance("Error fetching balance");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Card>
        <h2 className="text-2xl font-bold text-primary mb-6">Check Balance</h2>

        <div className="space-y-4">
          <Input
            label="Account Number"
            placeholder="Enter account number"
            value={account}
            onChange={(e) => setAccount(e.target.value)}
          />

          <Button
            variant="primary"
            className="w-full mt-2"
            onClick={checkbalance}
            disabled={loading}
          >
            {loading ? "Checking..." : "Check Balance"}
          </Button>
        </div>

        {balance !== null && (
          <div className="mt-8 p-6 bg-blue-50 rounded-xl text-center border border-blue-100">
            <p className="text-secondary mb-2">Available Balance</p>
            <p className="text-4xl font-bold text-accent">
              {typeof balance === 'number' ? `₹${balance.toLocaleString()}` : balance}
            </p>
          </div>
        )}
      </Card>
    </div>
  )
}

export default Balance;