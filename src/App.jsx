import Article from "./components/Article";
import LoginForm from "./components/LoginForm";
import DarkText from "./components/DarkText";
import DarkModeToggle from "./components/DarkModeToggle";

const App = () => {
  return (
    <div className="bg-blue-300 min-h-screen flex justify-center items-center yang-jin">
      <DarkText />
      <DarkModeToggle />
    </div>
  );
};

export default App;
