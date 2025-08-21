const Form = (props) => {
  return (
    <form action={props.getWeather}>
      <input
        type="text"
        name="city"
        placeholder="Name of City"
      />
      <button type="submit">
        Get Weather
      </button>
    </form>
  )
}

export default Form;

// INFO: React 19からuseActionState導入により，formタグにactionが使用できるようになった．その場合，formタグから投稿されたデータはformDataで取得可能．これによりonChangeは不要に．
// Before React 19
// <form onSubmit={props.getWeather}>
//  <input
//     type="text"
//     name="city"
//     placeholder="Name of City"
//     onChange={e => props.setCity(e.target.value)}
// />