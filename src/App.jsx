import React from "react";
import { BrowserRouter } from "react-router-dom";
import MobileFrame from "./components/MobileFrame/MobileFrame";
import AppRoutes from "./routes/AppRoutes";

import "./styles/variables.css";
import "./styles/globals.css";

export default function App() {
  return (
    <BrowserRouter>
      <MobileFrame>
        <AppRoutes />
      </MobileFrame>
    </BrowserRouter>
  );
}