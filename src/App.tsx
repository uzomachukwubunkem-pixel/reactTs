import Greeting from "./components/Greeting" // typed component
import Counter from  "./components/Counter"   // typed component

// The main App component – no props needed.
const App: React.FC = () => {
  return (
    <div>
      <h1>TypeScript Conversion Demo</h1>
      {/* Pass a string 'World' to Greeting – TypeScript will check it's a string */}
      <Greeting name="World" />
      <Counter />
    </div>
  );
};

export default App;