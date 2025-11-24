import axios from 'axios';
import { useState } from 'react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Card from '../../components/Card';

function Transfer() {
  const [senderName, setSenderName] = useState("");
  const [senderAcc, setSenderAcc] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [receiverAcc, setReceiverAcc] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTransfer = async () => {
    if (!senderAcc || !receiverAcc || !amount) {
      alert("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5003/transfer", {
        senderName,
        senderAcc,
        receiverName,
        receiverAcc,
        amount: Number(amount),
      });
      console.log(response.data)

      alert(response.data.message);
      // Clear form
      setSenderName("");
      setSenderAcc("");
      setReceiverName("");
      setReceiverAcc("");
      setAmount("");
    } catch (error) {
      console.error("Error:", error);
      alert("Transfer failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card>
        <h2 className="text-2xl font-bold text-primary mb-6">Transfer Money</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-secondary border-b pb-2">Sender Details</h3>
            <Input
              label="Sender Name"
              placeholder="Enter sender name"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
            />
            <Input
              label="Sender Account"
              placeholder="Enter sender account"
              value={senderAcc}
              onChange={(e) => setSenderAcc(e.target.value)}
            />
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-secondary border-b pb-2">Receiver Details</h3>
            <Input
              label="Receiver Name"
              placeholder="Enter receiver name"
              value={receiverName}
              onChange={(e) => setReceiverName(e.target.value)}
            />
            <Input
              label="Receiver Account"
              placeholder="Enter receiver account"
              value={receiverAcc}
              onChange={(e) => setReceiverAcc(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100">
          <Input
            label="Amount to Transfer"
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="max-w-xs"
          />
          <Button
            variant="primary"
            className="mt-4"
            onClick={handleTransfer}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Transfer Money'}
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default Transfer;