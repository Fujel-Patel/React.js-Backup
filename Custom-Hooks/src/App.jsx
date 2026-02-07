import useCurrencyInfo from './hooks/useCurrencyInfo'
import InputBox from './components/InputBox'
import './App.css'
import { useCallback, useState, useRef } from 'react'
import useCountryName from './hooks/useCountryName'

function App() {
  const [amount, setAmount] = useState('');
  const [from, setFrom] = useState("inr");
  const [to, setTo] = useState("eur");
  const [convertedAmount, setConvertedAmount] = useState('');

  const clickedButtonRef = useRef(null)
  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);
  const countryInfo = useCountryName();
  const countryOption = Object.keys(countryInfo);
  //  if(options === countryOption){
  //     const Name = countryOption.value(useCountryName)
  // }

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  }

  const clickedButton = useCallback(() => {
    if (clickedButtonRef.current) {
      clickedButtonRef.current.classList.remove('bg-blue-600');
      clickedButtonRef.current.classList.add('bg-blue-900');
    }

    const delay = 1000;
    setTimeout(() => {
      if (clickedButtonRef.current) {
        clickedButtonRef.current.classList.remove('bg-blue-900');
        clickedButtonRef.current.classList.add('bg-blue-600');
      }
    }, delay)
  })

  return (
    <>
      <div
        className='w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat'
        style={{
          backgroundImage: `url('https://img.freepik.com/free-vector/digital-currency-exchange-techno-concept-background-design_1017-58785.jpg?semt=ais_hybrid&w=740')`
        }}>
        <div className="w-full">
          <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                convert();
              }}
            >
              <div className="w-full mb-1">
                <InputBox
                  label="From"
                  amount={amount}
                  currencyOptions={(options, countryOption)}
                  onCurrencyChange={(currency ,country) => setFrom(currency+" " +" " +country)}
                  selectCurrency={from}
                  onAmountChange={(amount) => setAmount(amount)}
                />
              </div>
              <div className="relative w-full h-0.5">
                <button
                  type='button'
                  onClick={swap}
                  className='absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5'
                >Swap</button>
              </div>
              <div className="w-full mt-1 mb-4">
                <InputBox
                  label="To"
                  amount={convertedAmount}
                  currencyOptions={options}
                  onCurrencyChange={(currency) => setTo(currency)}
                  selectCurrency={to}
                  amountDisable
                />
              </div>
              <button className='w-full bg-blue-600 text-white py-4 px-3 rounded-lg cursor-pointer'
                onClick={clickedButton}
                ref={clickedButtonRef}
              >
                Convert {from.toUpperCase()} to {to.toUpperCase()}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
