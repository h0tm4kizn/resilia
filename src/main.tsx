import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app/App";
import ScrollToTop from "./pages/landing/ScrollToTop";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop route showButton={false} />
      <App />
    </BrowserRouter>
  </StrictMode>,
);
