import { useEffect, useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";

const API_URL_BASE = import.meta.env.VITE_URL_BASE_BACK;

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const testApi = async () => {
    try {
      const response = await fetch(`${API_URL_BASE}`);
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error("Error fetching API:", error);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      testApi();
    }, 2000);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center py-10 px-4">
      <h1 className="text-4xl font-bold text-blue-800 mb-8">
        Sistema de Autenticación
      </h1>
      <div>
        {isLogin ? (
          <Login switchForm={() => setIsLogin(false)} />
        ) : (
          <Register switchForm={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  );
}

export default App;
