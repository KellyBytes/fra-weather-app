const Results = (props) => {
  return (
    <>
      {/* NOTE: ロード時にcountyデータがあれば右辺を表示 */}
      {/* useStateを使った場合 */}
      {/* {props.results.country &&
        <>
          <div>{props.results.country}</div>
          <div>{props.results.cityName}</div>
          <div>{props.results.temperature}<span>℃</span></div>
          <div>
            <img src={props.results.icon} alt="icon" />
            <span>{props.results.conditionText}</span>
          </div>
        </>
      } */}
      {/* useActionStateを使った場合 */}
      {props.results.location?.country &&
        <>
          <div className="results-country">{props.results.location.country}</div>
          <div className="results-city">{props.results.location.name}</div>
          <div className="results-temp">{props.results.current.temp_c}<span>℃</span></div>
          <div className="results-condition">
            <img src={props.results.current.condition.icon} alt="icon" />
            <span>{props.results.current.condition.text}</span>
          </div>
        </>
      }
    </>
  )
}

export default Results;