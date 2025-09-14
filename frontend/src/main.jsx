import "./main.scss"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { store } from "./store.js"
import { Provider } from "react-redux"
import "./i18n.js"
import App from "./App.jsx"
import "@fontsource/montserrat"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
)
