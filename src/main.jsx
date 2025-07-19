import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { store, persistor } from "./store/store.js";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import Toast from "./components/ui/Toast";
import { AuthProvider } from "./contexts/CommonAuth.jsx";

createRoot(document.getElementById("root")).render(
  <PersistGate persistor={persistor}>
    <Provider store={store}>
      <AuthProvider>
        <App />
        <Toast />
      </AuthProvider>
    </Provider>
  </PersistGate>
);
