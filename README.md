# **EthFetch — Ethereum Transaction Crawler**

EthFetch is a blockchain transaction crawler that retrieves, stores, and displays Ethereum address activity in a clean, searchable interface.  
It fetches on-chain transaction data using public Ethereum APIs, saves them in a MongoDB database, and visualizes them through a modern MERN-based frontend.

---

## 🚀 Features

- **Fetch Ethereum transactions** for any wallet address  
- **Backend API** to retrieve, save, and serve transaction data  
- **MongoDB storage** for efficient querying and caching  
- **Clean React UI** for viewing transactions  
- **Automatic deduplication** of transactions  
- **Error-handling + validation** for invalid or empty addresses  

---

## 🧱 Tech Stack

**Frontend:** React  
**Backend:** Node.js • Express  
**Database:** MongoDB  
**Other:** Axios • Mongoose • Etherscan / public ETH APIs

---

## 📦 Installation & Setup

### **1. Clone the repo**
```
git clone https://github.com/seifsalehh/EthFetch.git
cd EthFetch
2. Install backend dependencies

cd server
npm install
3. Add your environment variables
Create a .env file inside /server:


MONGO_URI=your_mongodb_connection_string
ETHERSCAN_API_KEY=your_api_key_here
PORT=5000
4. Start the backend

npm start
5. Install frontend dependencies

cd ../client
npm install
6. Start the frontend

npm start
🔍 API Endpoints (Backend)
Method	Endpoint	Description
GET	/api/tx/:address	Fetch transactions for a given ETH address
DELETE	/api/tx/:address	Clear cached transactions for an address


/assets/screenshot-dashboard.png
/assets/screenshot-results.png
📈 Future Improvements
Live transaction polling

Charting transaction patterns

Add wallet tagging

Export to CSV

Support for multiple blockchains (BSC, Polygon, etc.)

Deploy backend + frontend online
```
🤝 Contributing
Pull requests are welcome.
For major changes, open an issue to discuss what you’d like to modify.

📬 Contact
Seif Saleh

💼 LinkedIn: https://www.linkedin.com/in/seifeldin-saleh-24a091287

📧 Email: Seifeldin077@gmail.com
