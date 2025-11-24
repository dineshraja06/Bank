import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

function Sign() {
    const navigate = useNavigate();
    const [store, setStore] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setStore({ ...store, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:5003/login', store);
            console.log(response.data);
            if (response.data.success) {
                localStorage.setItem("userName", store.name);
                navigate('/dashboard');
            } else {
                setError('Invalid credentials');
            }
        } catch (err) {
            console.error("Login error:", err);
            setError('Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-primary">Welcome Back</h2>
                    <p className="text-secondary mt-2">Sign in to your account</p>
                </div>

                <div className="space-y-4">
                    <Input
                        label="Name"
                        placeholder="Enter your name"
                        name="name"
                        value={store.name}
                        onChange={handleChange}
                    />
                    <Input
                        label="Email"
                        placeholder="Enter your email"
                        name="email"
                        value={store.email}
                        onChange={handleChange}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        name="password"
                        value={store.password}
                        onChange={handleChange}
                    />

                    {error && (
                        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                            {error}
                        </div>
                    )}

                    <Button
                        variant="primary"
                        className="w-full mt-6"
                        onClick={handleSubmit}
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </Button>

                    <div className="text-center mt-4">
                        <p className="text-sm text-secondary">
                            Don't have an account?{' '}
                            <Link to="/create" className="text-accent hover:underline font-medium">
                                Create one
                            </Link>
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
}

export default Sign;