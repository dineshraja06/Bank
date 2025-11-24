import axios from 'axios';
import React, { useState } from 'react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Card from '../../components/Card';

function Withdraw() {
  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleWithdraw = async () => {
    const numericAmount = Number(amount);
    if (!account || !numericAmount || isNaN(numericAmount) || numericAmount <= 0) {
      alert('Please enter valid details');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5003/withdraw', {
        account,
        amount: numericAmount,
      });

      alert(res.data.message + "\nNew Balance: " + res.data.newBalance);
      setAmount('');
      setAccount('');
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data.message) {
        alert(err.response.data.message);
      } else {
        alert("Error withdrawing money");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <Card>
        <h2 className="text-2xl font-bold text-primary mb-6">Withdraw Money</h2>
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
            onClick={handleWithdraw}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Withdraw'}
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default Withdraw;
