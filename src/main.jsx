import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App.jsx";


// React application ko HTML ke #root element ke andar
// render karta hai.
//
// StrictMode development mein potentil isues ko detect
// krne mein help krta hai.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);



