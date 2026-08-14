import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";


import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";

import AppRoutes from "./routes/AppRoutes";
import reportWebVitals from "./reportWebVitals";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <MantineProvider>
      <AppRoutes />
    </MantineProvider>
  </React.StrictMode>
);

reportWebVitals();