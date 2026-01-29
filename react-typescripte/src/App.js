import Greeting from "./code1.ts";
import Counter from "./components/code2.tsx";

function App() {
  const name = Greeting("jgddvb");
  return (
    <div>
      {name}
      <Counter />
    </div>
  );
}

export default App;
