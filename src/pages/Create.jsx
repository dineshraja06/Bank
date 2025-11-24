import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

function Create() {
  const navigate = useNavigate();

  const [store, setStore] = useState({
    name: "",
    mobile: "",
    aadhar: "",
    date: "",
    age: "",
    email: "",
    password: "",
    account: "",
    initialAmount: 1000,
  });

  const handleChange = (e) => {
    setStore({
      ...store,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5003/user", store);
      alert("✅ Account Created Successfully");
      setStore({
        name: "",
        mobile: "",
        aadhar: "",
        date: "",
        age: "",
        email: "",
        password: "",
        account: "",
        initialAmount: 1000,
      });
      navigate("/");
    } catch (error) {
      console.error("❌ Error sending data:", error);
      alert("❌ Submission failed.");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 py-12">
      <Card className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-primary">Create Account</h2>
          <p className="text-secondary mt-2">Join us today and manage your finances</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Full Name"
              placeholder="Enter your name"
              name="name"
              value={store.name}
              onChange={handleChange}
            />
            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              name="email"
              value={store.email}
              onChange={handleChange}
            />
            <Input
              label="Mobile Number"
              type="number"
              placeholder="Mobile No"
              name="mobile"
              value={store.mobile}
              onChange={handleChange}
            />
            <Input
              label="Aadhar Number"
              type="number"
              placeholder="Aadhar No"
              name="aadhar"
              value={store.aadhar}
              onChange={handleChange}
            />
            <Input
              label="Date of Birth"
              type="date"
              name="date"
              value={store.date}
              onChange={handleChange}
            />
            <Input
              label="Age"
              type="number"
              placeholder="Age"
              name="age"
              value={store.age}
              onChange={handleChange}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Password"
              name="password"
              value={store.password}
              onChange={handleChange}
            />
            <Input
              label="Account Number"
              type="number"
              placeholder="Account Number"
              name="account"
              value={store.account}
              onChange={handleChange}
            />
            <Input
              label="Initial Amount"
              type="number"
              placeholder="Initial Amount"
              name="initialAmount"
              value={store.initialAmount}
              onChange={handleChange}
            />
          </div>

          <div className="pt-4">
            <Button variant="primary" className="w-full">
              Create Account
            </Button>
          </div>

          <div className="text-center mt-4">
            <p className="text-sm text-secondary">
              Already have an account?{' '}
              <Link to="/sign" className="text-accent hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default Create;
