require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();


app.use(cors());


const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY; 



app.get('/transactions', async (req, res) => {
  try {
    const { wallet, block } = req.query;
    if (!wallet || !block) {
      return res
        .status(400)
        .json({ error: 'Missing wallet or block parameter!' });
    }

    const url = `https://api.etherscan.io/api?module=account&action=txlist&address=${wallet}&startblock=${block}&endblock=99999999&sort=asc&apikey=${ETHERSCAN_API_KEY}`;

    const response = await axios.get(url);

  
    if (response.data.status !== '1') {
      return res.status(400).json({
        error: 'Failed to fetch transactions from Etherscan',
        details: response.data
      });
    }

 
    res.json(response.data.result);
  } catch (error) {
    console.error('Error in /transactions route:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


app.get('/balance', async (req, res) => {
  try {
    const { wallet, date } = req.query;
    if (!wallet || !date) {
      return res
        .status(400)
        .json({ error: 'Missing wallet or date parameter!' });
    }


    return res.json({ balance: '1.2345' });
  } catch (error) {
    console.error('Error in /balance route:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
