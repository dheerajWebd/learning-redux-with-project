import React from "react";
import { useSelector } from "react-redux";
import Loder from "./Loder";
import ForcastData from "./ForcastData";
const WeatherDeatils = () => {
  const data = useSelector(state => state.WeatherReduser);
  if (data.loding) {
    return <Loder />;
  }
  return (
    <>
      <div className="h-50  w-full text-black flex flex-col items-center justify-center">
        <div className="card bg-yellow-500 text-black ">
          <div className="card-body items-center text-center">
            <h2 className="card-title text-black">{data?.weatherData?.name}</h2>
            <p className="text-black flex">
              {data?.weatherData?.main?.temp}
             &deg;C
            </p>
            <div className="card-actions items-center justify-end">
              <button className="btn badge badge-outline">
                MAX {data?.weatherData?.main?.temp_max}
                &deg;C
              </button>
              <button className="btn badge badge-outline text-black">
                MIN {data?.weatherData?.main?.temp_min}
                 &deg;C
              </button>
            </div>
          </div>
        </div>
      </div>
      <ForcastData />
    </>
  );
};

export default WeatherDeatils;
