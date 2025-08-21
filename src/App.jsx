// import { useState } from "react";
import { useActionState } from 'react';
import Title from './components/Title';
import Form from './components/Form';
import Results from './components/Results';
import Loading from './components/Loading';
import Footer from './components/Footer';

const App = () => {
  // const [loading, setLoading] = useState(false);
  // const [city, setCity] = useState('');

  // const [results, setResults] = useState({
  //   country: '',
  //   cityName: '',
  //   temperature: '',
  //   conditionText: '',
  //   icon: ''
  // });

  // const getWeather = (e) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  //   fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`)
  //     .then(res => res.json())
  //     // .then(data => console.log(data));
  //     .then(data => {
  //       setResults({
  //         country: data.location.country,
  //         cityName: data.location.name,
  //         temperature: data.current.temp_c,
  //         conditionText: data.current.condition.text,
  //         icon: data.current.condition.icon
  //       })
  //       setLoading(false);
  //     });
  // }

  const getWeather = (prevState, formData) => {
    const city = formData.get('city');
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    return fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`).then(
      (res) => res.json()
    );
  };

  const [returnedData, formAction, isPending] = useActionState(getWeather, '');

  return (
    <div className="wrapper">
      <div className="container">
        <Title />
        {/* <Form setCity={setCity} getWeather={getWeather} />
        {loading ? <Loading /> : <Results results={results} />} */}
        <Form getWeather={formAction} />
        {isPending ? <Loading /> : <Results results={returnedData} />}
      </div>
      <Footer />
    </div>
  );
};

export default App;
