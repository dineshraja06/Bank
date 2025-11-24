import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './nav.css'
// import "../nav.css";
import './App.css'

// import { Router } from 'express'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Create from './pages/Create';
import Sign from './pages/Sign';
import Dash from './pages/Dash';

// Dashboard sub-pages
import Deposit from './pages/Deposit.jsx';
import Withdraw from './pages/Signinoption/Withdraw.jsx';
import Transfer from './pages/Signinoption/Transfer.jsx';
import Balance from './pages/Signinoption/Balance.jsx';
import Detail from './pages/Signinoption/Detail.jsx';
// import Change from './assets/Signinoption/Change.jsx';
// import SpinWheel from './assets/Spinwheel.jsx';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Routes>
          {/* Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/sign" element={<Sign />} />
          <Route path="/dashboard" element={<Dash />} />

          {/* Dashboard Sub Pages */}
          <Route path="/dashboard/deposit" element={<Deposit />} />
          <Route path="/dashboard/withdraw" element={<Withdraw />} />
          <Route path="/dashboard/transfer" element={<Transfer />} />
          <Route path="/dashboard/balance" element={<Balance />} />
          <Route path="/dashboard/detail" element={<Detail />} />
          {/* <Route path="/dashboard/change" element={<Change />} /> */}

          {/* Extra */}
          {/* <Route path="/spin" element={<SpinWheel />} /> */}
        </Routes>
      </Router>

    </>
  )
}

export default App



