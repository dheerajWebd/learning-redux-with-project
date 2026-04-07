import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  SetCityAction,
  WeatherThunkFetchData,
} from "./implimetationInproject/WeatherAction/weatherAction";

const Search = () => {
  const city = useSelector(state => state.WeatherReduser.city);
  const dispatch = useDispatch();
  const data = useSelector(state => state.WeatherReduser);
  function heandlechange(e) {
    dispatch(SetCityAction(e.target.value));
  }
  function heandleclick() {
    dispatch(WeatherThunkFetchData(city));
  }
  useEffect(() => {
    dispatch(WeatherThunkFetchData(city));
  }, []);
 
  return (
    <div className="sticky top-0 z-50 w-full h-30 bg-black flex flex-col ml-5 items-center justify-center ">
      <h1 className="text-blue-400 mr-10">Weather Dashbord</h1>
      <div className="join mr-10">
        <label className="input m-auto">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            type="search"
            onChange={heandlechange}
            value={city}
            required
            placeholder="Search"
          />
        </label>
        <button
          className="btn btn-neutral ml-2- join-item"
          disabled={data.loding}
          onClick={heandleclick}
        >
          {data.loding ? "loding" : "Search"}
        </button>
      </div>
    </div>
  );
};

export default Search;
