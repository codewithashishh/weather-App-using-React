import { useState } from 'react'






function App() {

const [city, setCity] = useState("")
const [loading, setLoading] = useState(false)
const [weather, setWeather] = useState(null)
const [error, setError] = useState(null)


const search = async()=>{
  setError(null)
  if(!city.trim()) return;
  setLoading(true)

   try{
  const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=718485f3ac2e5e7ba31d3fc81ae03cbf&units=metric`)

if (!response.ok) {
  throw new Error("City not found");
}
const data = await response.json()
   setWeather(data)
  
  }
   catch(error){
  console.log(error);
  setError(error.message);
}
    finally{
      setLoading(false)
    }
    
}  





  return (
    <>
    
    <div className="min-h-screen bg-gradient-to-br from-sky-400 via-purple-500 to-indigo-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/30">

        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Weather App
        </h1>

        <form className="flex gap-2 mb-6"
        onSubmit={(e) => {
        e.preventDefault();
         search();
  }}
        >
          <input
            type="text"
            value={city}
            onChange={(e)=>{
              setCity(e.target.value)
            }}
            placeholder="Enter city..."
            className="flex-1 px-4 py-3 rounded-lg outline-none bg-white text-gray-800 placeholder-gray-500"
            required
          />

          <button type="submit"
          
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-lg font-semibold transition"
          >
            Search
          </button>
        </form>

    {error && (
  <p className="text-red-200 text-center mt-3">
    {error}
  </p>

      )}
        
        {loading?(<p>Loading......</p>): weather?(
        <div className="bg-white/20 rounded-xl p-5 text-white">

          <h2 className="text-2xl font-bold text-center">
            {weather?.name}
          </h2>

          <p className="text-center text-lg mb-4">
            {weather?.weather?.[0]?.description}
          </p>

          <div className="text-center mb-6">
            <h1 className="text-6xl font-bold">
              {Math.round(weather?.main?.temp)}°C
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-white/20 rounded-lg p-3 text-center">
              <p className="text-sm">Humidity</p>
              <p className="text-xl font-semibold">{weather?.main?.humidity}%</p>
            </div>

            <div className="bg-white/20 rounded-lg p-3 text-center">
              <p className="text-sm">Wind</p>
              <p className="text-xl font-semibold">{weather?.wind?.speed} km/h</p>
            </div>

            <div className="bg-white/20 rounded-lg p-3 text-center">
              <p className="text-sm">Feels Like</p>
              <p className="text-xl font-semibold">{Math.round(weather?.main?.feels_like)}°C</p>
            </div>

            <div className="bg-white/20 rounded-lg p-3 text-center">
              <p className="text-sm"> Pressure </p>
              <p className="text-xl font-semibold">{weather?.main?.pressure} hPa</p>
            </div>

          </div>

        </div> ):null}

      </div>
    </div>
    </>
  );
}

export default App;
