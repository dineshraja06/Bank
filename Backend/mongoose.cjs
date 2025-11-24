const express=require('express')
const app=express()
const mongoose=require('mongoose')
const cors=require('cors')

// const bcrypt= require('bcrypt')
app.use(cors());
app.use(express.json())



mongoose.connect("mongodb+srv://dineshrajaselvam06:Saran@cluster0.cloc19i.mongodb.net/Bank?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
    console.log("Db connected")
})
.catch((error)=>{
    console.log(error)
})

const userSchema= new mongoose.Schema({
    name: {
      type: String,
      required: true,
    },
    mobile: {
      type: Number,
      required: true,
    },
    aadhar: {
      type: Number,
      required: true,
    //   unique: true,
    },
    date: {
      type: Date,
      required: true,
    },
    age: {
      type: Number,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    account: {
      type: Number,
      required: true,
    //   unique: true,
    },
    initialAmount: {
      type: Number,
      default: 1000, // Set default value if hidden in frontend
    }
  });
  const User = mongoose.model('User', userSchema);

// mongoose.connect("mongodb+srv://dineshrajaselvam06:Saran@cluster0.cloc19i.mongodb.net/Bank?retryWrites=true&w=majority&appName=Cluster0")
// .then(()=>{
//     console.log("Db connected")
// })
// .catch(()=>{
//     console.log(error)
// })

// app.post("/login", async(req,res)=>{
//     const{email,password}= req.body;
//     const user=await User.findOne({email,password})
//     if (user) {
//         res.send({ success: true, message: 'Login successful' });
//       } else {
//         res.send({ success: false, message: 'Invalid email or password' });
//       }
// })

const bcrypt = require('bcrypt'); // make sure this is installed

app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.send({ success: false, message: 'Invalid email or password' });
        }

        // Plain-text check (NOT recommended for production)
        if (password !== user.password) {
            return res.send({ success: false, message: 'Invalid email or password' });
        }

        res.send({ success: true, message: 'Login successful' });

    } catch (err) {
        console.error("Login error:", err);
        res.status(500).send({ success: false, message: 'Server error' });
    }
});




app.post("/user", async(req,res)=>{

    try{
        console.log("Received data:", req.body);
        const user= new User(req.body);
        await user.save()
        res.send("data is sent")
    }
    catch (err){
        console.error("Backend error:", err); 
        res.status(500).send('Error deleting user');
    }
})

app.post("/deposit", async (req, res) => {
    const { account, amount } = req.body;

    if (!account || !amount || isNaN(amount)) {
        return res.status(400).send({ success: false, message: "Invalid input" });
    }

    try {
        const user = await User.findOne({ account });

        if (!user) {
            return res.status(404).send({ success: false, message: "User not found" });
        }

        user.initialAmount += Number(amount);
        await user.save();

        res.send({ success: true, message: "Deposit successful", newBalance: user.initialAmount });
    } catch (err) {
        console.error(err);
        res.status(500).send({ success: false, message: "Server error" });
    }
});

app.post("/withdraw", async (req, res) => {
  const { account, amount } = req.body;

  if (!account || !amount || isNaN(amount)) {
    return res.status(400).send({ success: false, message: "Invalid input" });
  }

  try {
    const user = await User.findOne({ account });

    if (!user) {
      return res.status(404).send({ success: false, message: "User not found" });
    }

    if (user.initialAmount < Number(amount)) {
      return res.status(400).send({ success: false, message: "Insufficient balance" });
    }

    user.initialAmount -= Number(amount);
    await user.save();

    res.send({ success: true, message: "Withdrawal successful", newBalance: user.initialAmount });
  } catch (err) {
    console.error(err);
    res.status(500).send({ success: false, message: "Server error" });
  }
});
app.post("/transfer", async (req, res) => {
  try {
    const { senderAcc, receiverAcc, amount } = req.body;

    if (!senderAcc || !receiverAcc || !amount) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Find sender
    const sender = await User.findOne({ account: senderAcc });
    if (!sender) return res.status(404).json({ message: "Sender account not found" });

    // Check balance
    if (sender.initialAmount < amount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    // Find receiver
    const receiver = await User.findOne({ account: receiverAcc });
    if (!receiver) return res.status(404).json({ message: "Receiver account not found" });

    // Update balances
    sender.initialAmount -= Number(amount);
    receiver.initialAmount += Number(amount);

    await sender.save();
    await receiver.save();

    res.json({ message: "✅ Transfer successful" });

  } catch (err) {
    console.error("Transfer error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.get("/balance", async (req, res) => {
  try {
    const account = req.query.account;
    console.log("Received request for account:", account);

    // Find user by account number
    const user = await User.findOne({ account: account });

    if (!user) {
      return res.status(404).json({ balance: 0, message: "Account not found" });
    }

    res.json({ balance: user.initialAmount });
  } catch (err) {
    console.error("Balance check error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Get full customer details by account number
app.get("/customer", async (req, res) => {
  try {
    const account = req.query.account;
    console.log("Fetching customer details for:", account);

    const user = await User.findOne({ account: account });

    if (!user) {
      return res.status(404).json({ message: "Customer not found" });
    }

    // Send all customer details
    res.json(user);
  } catch (err) {
    console.error("Customer fetch error:", err);
    res.status(500).json({ error: err.message });
  }
});




app.listen(5003,()=>{
    console.log('server running  http://localhost:5003')
})