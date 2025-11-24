import axios from 'axios';
import { useState } from 'react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Card from '../../components/Card';

function Detail() {
  const [customer, setCustomer] = useState(null);
  const [account, setAccount] = useState("");
  const [loading, setLoading] = useState(false);

  const getCustomerDetails = async () => {
    if (!account) {
      alert("Please enter an account number");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:5003/customer?account=${account}`);
      setCustomer(response.data);
    } catch (error) {
      console.error("Error fetching customer:", error);
      setCustomer(null);
      alert("Customer not found or error fetching details");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <Card className="mb-8">
        <h2 className="text-2xl font-bold text-primary mb-6">Customer Details</h2>
        <div className="flex gap-4">
          <Input
            placeholder="Enter Account Number"
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            className="flex-1"
          />
          <Button
            variant="primary"
            onClick={getCustomerDetails}
            disabled={loading}
            className="mt-1" // Align with input
          >
            {loading ? "Loading..." : "Fetch Details"}
          </Button>
        </div>
      </Card>

      {customer && (
        <Card>
          <h3 className="text-xl font-semibold text-primary mb-6 border-b pb-4">Account Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DetailItem label="Name" value={customer.name} />
            <DetailItem label="Account Number" value={customer.account} />
            <DetailItem label="Email" value={customer.email} />
            <DetailItem label="Mobile" value={customer.mobile} />
            <DetailItem label="Aadhar Number" value={customer.aadhar} />
            <DetailItem label="Date of Birth" value={new Date(customer.date).toLocaleDateString()} />
            <DetailItem label="Age" value={customer.age} />
            <DetailItem label="Current Balance" value={`₹${customer.initialAmount}`} highlight />
          </div>
        </Card>
      )}
    </div>
  )
}

const DetailItem = ({ label, value, highlight }) => (
  <div className="flex flex-col">
    <span className="text-sm text-secondary mb-1">{label}</span>
    <span className={`font-medium text-lg ${highlight ? 'text-accent font-bold' : 'text-primary'}`}>
      {value}
    </span>
  </div>
);

export default Detail;