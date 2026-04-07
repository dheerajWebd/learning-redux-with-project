import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import store from "./implimetationInproject/store.js";
import Search from "./search.jsx";
import WeatherDeatils from "./weatherDeatils.jsx";
import ForcastData from "./ForcastData.jsx";
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <Search />
    <WeatherDeatils />
  </Provider>
);
