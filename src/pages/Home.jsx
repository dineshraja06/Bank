import React from 'react';
import { Link } from "react-router-dom";
import Button from "../components/Button";

function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="max-w-3xl w-full text-center space-y-8">
        <h1 className="text-5xl font-bold text-primary tracking-tight">
          Banking Made <span className="text-accent">Simple</span>
        </h1>
        <p className="text-xl text-secondary max-w-2xl mx-auto">
          Experience the future of banking with our secure, fast, and user-friendly platform. Manage your finances with ease.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <Link to="/create">
            <Button variant="primary" className="w-full sm:w-auto text-lg px-8 py-3">
              Create Account
            </Button>
          </Link>
          <Link to="/sign">
            <Button variant="outline" className="w-full sm:w-auto text-lg px-8 py-3">
              Sign In
            </Button>
          </Link>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-accent text-2xl">
            🛡️
          </div>
          <h3 className="text-lg font-semibold text-primary mb-2">Secure</h3>
          <p className="text-secondary">Top-notch security to keep your money and data safe.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-accent text-2xl">
            ⚡
          </div>
          <h3 className="text-lg font-semibold text-primary mb-2">Fast</h3>
          <p className="text-secondary">Instant transfers and real-time updates on your balance.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-accent text-2xl">
            📱
          </div>
          <h3 className="text-lg font-semibold text-primary mb-2">Mobile Ready</h3>
          <p className="text-secondary">Access your account from anywhere, on any device.</p>
        </div>
      </div>
    </div>
  )
}

export default Home