import { useSelector } from "react-redux";

const ForcastData = () => {
  const { forecast, weatherData } = useSelector(state => state.WeatherReduser);

  return (
    <div className="w-full flex items-center justify-center">
      <div className="card bg-neutral text-neutral-content ">
        <div className="card-body items-center text-center">
          <h2 className="card-title">{weatherData?.name}</h2>
          {forecast &&
            forecast.map((item,index) => {
              return (
                <div key={index} className="flex ">
                  {item.dt_txt}
                  <p className="text-red-600 ml-1">
                     _{item.main.temp}
                    &deg;C
                  </p>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default ForcastData;
