import axios from "axios";
import {
  FETCH_FORCAST_SUCCSESS,
  FETCH_WEATHER_ERROR,
  FETCH_WEATHER_PANDING,
  FETCH_WEATHER_SUCCESS,
  SET_CITY,
} from "../weatherConstent";
import { weatherApi } from "../../axiosConfig/config";

export const weratherAction = value => {
  return {
    type: FETCH_WEATHER_SUCCESS,
    paylode: value,
  };
};
export const ForecastAction = value => {
  return {
    type: FETCH_FORCAST_SUCCSESS,
    paylode: value,
  };
};
export const ErrorAction = value => {
  return {
    type: FETCH_WEATHER_ERROR,
    paylode: value,
  };
};
export const panddingAction = () => {
  return {
    type: FETCH_WEATHER_PANDING,
  };
};
export const SetCityAction = value => {
  return {
    type: SET_CITY,
    paylode: value,
  };
};

export const WeatherThunkFetchData = city => async disPatch => {
  disPatch(panddingAction());
  const apikey = "your api key";
  try {
    const response = await weatherApi.get(
      `/weather?q=${city}&units=metric&appid=${apikey}`
    );
    const forecastResponse = await weatherApi.get(
      `/forecast/?q=${city}&units=metric&appid=${apikey}`
    );
    const weather = response?.data;
    const forecastResponse2 = forecastResponse?.data?.list;

    disPatch(weratherAction(weather));
    disPatch(ForecastAction(forecastResponse2));
  } catch (error) {
    disPatch(ErrorAction(error));
    console.log(error);
  }
};
