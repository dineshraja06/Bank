import axios from 'axios';
import React, { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

function Deposit() {
  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDeposit = async () => {
    const numericAmount = Number(amount);
    if (!account || !numericAmount || isNaN(numericAmount) || numericAmount <= 0) {
      alert("Please enter a valid amount and account number");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5003/deposit', { amount: numericAmount, account });
      alert(res.data.message + "\nNew Balance: " + res.data.newBalance);
      setAmount('');
      setAccount('');
    } catch (err) {
      console.error(err);
      alert("Error depositing money");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Card>
        <h2 className="text-2xl font-bold text-primary mb-6">Deposit Money</h2>
        <div className="space-y-4">
          <Input
            label="Account Number"
            placeholder="Enter account number"
            value={account}
            onChange={(e) => setAccount(e.target.value)}
          />
          <Input
            label="Amount"
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <Button
            variant="primary"
            className="w-full mt-4"
            onClick={handleDeposit}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Deposit'}
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default Deposit;