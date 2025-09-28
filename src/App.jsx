import Title from "./components/Title";
import Converter from './components/Converter';
import useCurrencyInfo from './hooks/useCurrencyInfo';

function App() {
  const { error } = useCurrencyInfo();
  
  return (
    <div className="h-screen bg-black text-white flex flex-col items-center">
      <Title />
      <Converter />
    </div>
  );
}

export default App;
