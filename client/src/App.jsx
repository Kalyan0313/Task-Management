import React from "react";
import { AuthProvider } from "./contexts/AuthContext";
import AppRouter from "./AppRouter";
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
};

export default App;