import { combineReducers } from "redux";
import { WeatherReduser } from "./WeatherReduser";

export const rootReduser = combineReducers({
  WeatherReduser:WeatherReduser,
})