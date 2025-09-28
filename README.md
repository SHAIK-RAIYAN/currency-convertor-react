# Currency Converter 💸

Welcome to **Currency Converter**—a sleek React app that lets you convert currencies worldwide in real-time! 🌍 Built with **React**, **TailwindCSS**, and **FontAwesome**, this app combines a modern UI with live exchange rates and dynamic country flags. Perfect for travelers, finance enthusiasts, or anyone curious about global money! 💰✈️

![Currency Converter Screenshot](https://github.com/SHAIK-RAIYAN/currency-convertor-react/blob/7f90a2b112a3fb22410a899625b965a2d956a628/src/assets/CC.png)

---

## 📑 Table of Contents

- [Getting Started](#getting-started) 🛠️
- [How to Use](#how-to-use) 🎯
- [Features](#features) ✨
- [Technical Details](#technical-details) 💻
- [Project Structure](#project-structure) 📂

---

## Getting Started 🛠️

Follow these steps to get the app running locally:

1. Clone the repo:
   ```bash
   git clone https://github.com/your-username/currency-converter-react.git
   ```
2. Navigate to the project folder:
   ```bash
   cd currency-converter-react
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:5173](http://localhost:5173) in your browser. 🖱️

> Don’t forget to add your API key in a `.env` file as `VITE_EXCHANGE_API_KEY=your_key`.

---

## How to Use 🎯

1. Enter the amount to convert. 💵
2. Select the **From** currency (default: USD). 🇺🇸
3. Select the **To** currency (default: INR). 🇮🇳
4. Click **Convert** to fetch the live exchange rate and conversion. 🔄
5. Swap currencies with the exchange icon (↺). 🔃
6. If you pick the same currency for both fields, a friendly error appears. ⚠️
7. See the conversion result and exchange rate displayed neatly below. 📊

---

## ✨ Features

- **Dynamic Flags** 🌐: Flags update automatically with your currency selection.
- **Real-Time Exchange Rates** ⏱️: Fetches live rates from **ExchangeRate API**.
- **Error Handling** ⚠️: Shows clear messages for API issues or invalid selections.
- **Loading State** ⏳: Spinner or "Fetching..." message while API is loading.
- **Responsive Design** 📱💻: Works beautifully on mobile, tablet, and desktop.
- **Swap Currencies** 🔄: Flip the "From" and "To" currencies instantly.

---

## 💻 Technical Details

- **React**: Functional components with hooks for state management and effects. 🧩
- **TailwindCSS**: For fast, responsive styling and modern design. 🎨
- **FontAwesome**: Icons for swap and loading spinner. ⚡
- **Environment Variables**: API key stored securely with `.env`. 🔑
- **Error & Loading Handling**: Clean UI feedback for production readiness. 🛠️

---

## 📂 Project Structure

```
currency-converter-react/
├── src/
│   ├── components/
│   │   ├── Converter.jsx       # Main currency converter UI 🛠️
│   │   ├── Error.jsx           # Error display component ⚠️
│   │   └── Title.jsx           # App header/title 🌟
│   ├── hooks/
│   │   └── useCurrencyInfo.js  # Custom hook to fetch exchange rates 🔗
│   ├── assets/
│   │   ├── currencyToCountry.js # Maps currencies to countries 🌍
│   │   └── codes.js            # Country codes for flags 🇺🇳
│   ├── App.jsx                 # Main app entry point 🚀
│   └── main.jsx                # React DOM renderer 🖥️
├── .env                        # Your API key 🔑
├── package.json                # Project dependencies 🧩
└── README.md                   # You’re reading it! 📖
```

---

⭐ **Spread the Love**  
If you like this project, give it a star ⭐ and share your feedback!  

💡 Crafted with ❤️ by [SHAIK_RAIYAN](https://github.com/SHAIK-RAIYAN)

