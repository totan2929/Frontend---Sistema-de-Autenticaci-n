import React, { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_BASE_URL;


function App() {

  const testApi = async () => {
    try {
      const response = await fetch(`${API_URL}`);
      const data = await response.json();
      console.log(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching API:', error);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      testApi();
    }, 2000);
  }, []);
  
  return (
    <div>
      <h1 className="text-3xl font-bold underline">Hello world!</h1>
    </div>
  );
}

export default App;
