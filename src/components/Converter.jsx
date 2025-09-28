import { useState, useEffect } from "react";
import {  motion, spring } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightArrowLeft, faSpinner } from "@fortawesome/free-solid-svg-icons";


import { currencyToCountry } from "./../assets/currencyToCountry";
import { countryList } from "./../assets/codes";
import useCurrencyInfo from "./../hooks/useCurrencyInfo";
import Error from './Error';


function Converter() {
  const { error, fetchData } = useCurrencyInfo();
  const [loading, setLoading] = useState(false);

  //flag
  const [fromCurr, setFromCurr] = useState("USD");
  const [toCurr, setToCurr] = useState("INR");
  //amount, convert
  const [amount, setAmount] = useState(1);
  const [conversion, setConversion] = useState("-------");
  const [exRate, setExRate] = useState("----");

  const [inputDisabled, setInputDisabled] = useState(false);

  const [formError, setFormError] = useState("");

  const swap = () => {
    setFromCurr(toCurr);  
    setToCurr(fromCurr);
  };

  const handleConvert = async () => {
    if (fromCurr === toCurr) {
      return;
    }
    
    setLoading(true);
    setInputDisabled(true);
    const resultData = await fetchData(fromCurr, toCurr, amount);
    if (resultData) {
      setConversion(`${amount} ${fromCurr} = ${resultData.result} ${toCurr}`);
      setExRate(`1 ${fromCurr} = ${resultData.rate} ${toCurr}`);
    }
      setLoading(false);

    setInputDisabled(false);
  };

  useEffect(() => {
    if (fromCurr === toCurr) {
      setFormError("From and To currencies cannot be the same!");
    } else {
      setFormError("");
    }
  }, [fromCurr, toCurr]);

  return (
    <motion.div
      initial={{ scale: 0.7, opacity: 0.2 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: spring, damping: 30 }}
      className="mt-40 text-white max-w-4xl mx-auto my-12 px-6 py-10 border-[0.5rem] border-[rgba(129,129,129,0.3)] rounded-xl backdrop-blur-md shadow-lg shadow-black/30 bg-black/20 md:fixed">
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-col my-5">
          <p className="self-start mb-2">Enter amount :</p>
          <input
            type="number"
            min={0}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={inputDisabled}
            className="w-[95%] mx-1 px-4 py-2 border border-gray-600 rounded-md text-lg text-white focus:outline-none focus:border-white"
          />
        </div>

        {/* FROM */}
        <div className="flex justify-between items-center my-8 flex-col md:flex-row">
          <div className="flex-1 my-2 md:my-0">
            <p className="mb-1">From :</p>
            <div className="flex items-center">
              <img
                src={`https://flagsapi.com/${countryList[fromCurr]}/flat/64.png`}
                alt="from-flag"
                className="w-10 mr-2"
              />
              <select
                disabled={inputDisabled}
                onChange={(e) => setFromCurr(e.target.value)}
                value={fromCurr}
                className="flex-1 px-3 py-2 border border-gray-600 rounded-md text-white [&_*]:text-black focus:outline-none focus:border-white">
                {Object.entries(currencyToCountry).map(
                  ([currency, countryName]) => (
                    <option key={countryName} value={currency}>
                      {currency} - {countryName}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          <div
            onClick={swap}
            disabled={inputDisabled}
            className="flex justify-center items-center bg-black/10 h-10 w-10 border border-white rounded-full cursor-pointer transition-transform active:scale-95 mx-6 md:mx-8 rotate-90 md:rotate-0">
            <FontAwesomeIcon icon={faArrowRightArrowLeft} size="lg" />
          </div>

          {/* To */}
          <div className="flex-1 my-2 md:my-0">
            <p className="mb-1">To :</p>
            <div className="flex items-center">
              <img
                src={`https://flagsapi.com/${countryList[toCurr]}/flat/64.png`}
                alt="to-flag"
                className="w-10 mr-2"
              />
              <select
                disabled={inputDisabled}
                onChange={(e) => setToCurr(e.target.value)}
                value={toCurr}
                className="flex-1 px-3 py-2 border border-gray-600 rounded-md text-white [&_*]:text-black focus:outline-none focus:border-white ">
                {Object.entries(currencyToCountry).map(
                  ([currency, countryName]) => (
                    <option key={countryName} value={currency}>
                      {currency} - {countryName}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
        </div>
        {/* error */}
        {formError && <p className="text-red-500 mb-2 text-sm">{formError}</p>}

        <div className="flex flex-col items-start">
          <div className="flex flex-col items-start my-4 p-3 border-2 border-white/30 rounded-lg bg-gradient-to-l from-neutral-700/50 to-black/50 w-[90%]">
            <h2 className="text-2xl font-semibold">{conversion}</h2>
            <div className="flex text-sm mt-1">
              Exchange Rate : <span className="ml-2">{exRate}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleConvert}
          disabled={inputDisabled || loading}
          className="w-full py-3 mt-4 bg-neutral-300 hover:scale-102 active:scale-97 text-black rounded-md text-lg font-medium transition">
          {loading ? <FontAwesomeIcon icon={faSpinner} spin /> : "Convert"}
        </button>
      </form>
      {/* error */}
      {error && <Error message={error} />}
    </motion.div>
  );
}

export default Converter;
