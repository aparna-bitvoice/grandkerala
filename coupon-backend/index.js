// server.js or index.js

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const codeRoutes = require('./routes/codeRoutes');
const webhookRoutes = require('./routes/webhook');
const dealerRoutes = require('./routes/dealerRoutes');

const app = express();


// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());



// Routes
app.use('/api', codeRoutes);
app.use('/webhook', webhookRoutes);
app.use('/api/dealers', dealerRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('✅ MongoDB Connected');

    app.listen(process.env.PORT || 5000, () => {
      console.log(`🚀 Server running on http://localhost:${process.env.PORT || 5000}`);
    });
  })
  .catch(err => console.error('❌ Mongo Error:', err));
