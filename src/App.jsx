import { Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import SignupPage from "./Components/SignupPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<SignupPage />} />
    </Routes>
  );
}

export default App;
