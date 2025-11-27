import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import StatusPage from "./pages/StatusPage";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <main className="main-container">
        <Dashboard />
        <StatusPage />
      </main>
    </>
  );
}

export default App;
