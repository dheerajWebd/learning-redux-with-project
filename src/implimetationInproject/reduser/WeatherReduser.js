import {
  FETCH_FORCAST_SUCCSESS,
  FETCH_WEATHER_ERROR,
  FETCH_WEATHER_PANDING,
  FETCH_WEATHER_SUCCESS,
  SET_CITY,
} from "../weatherConstent";

const initialState = {
  city: "rewa",
  weatherData: null,
  pandding: null,
  forecast: null,
  loding: false,
  error: null,
};

export const WeatherReduser = (state = initialState, action) => {
  if (action.type === FETCH_WEATHER_PANDING) {
    return {
      ...state,
      loding: true,
      error: null,
    };
  } else if (action.type === FETCH_FORCAST_SUCCSESS) {
    return {
      ...state,
      loding: false,
      forecast: action.paylode,
    };
  } else if (action.type === FETCH_WEATHER_SUCCESS) {
    return {
      ...state,
      loding: false,
      weatherData: action.paylode,
    };
  } else if (action.type === FETCH_WEATHER_ERROR) {
    return {
      ...state,
      loding: false,
      error: action.paylode,
    };
  } else if (action.type === SET_CITY) {
    return {
      ...state,
      city:action.paylode,
    };
  } else {
    return state;
  }
};
