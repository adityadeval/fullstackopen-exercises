import { useState } from 'react'

const Button = (props) => {
    return (
      <button onClick={props.onClick}>
        {props.heading}
      </button>
    )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const total = good + bad + neutral

  return (
    <div>
      <h1>give feedback</h1>
      <Button heading="good" onClick={() => setGood(good + 1)}/>
      <Button heading="neutral" onClick={() => setNeutral(neutral + 1)}/>
      <Button heading="bad" onClick={() => setBad(bad + 1)}/>

      <h1>statistics</h1>
      <div>good {good}</div>
      <div>neutral {neutral}</div>
      <div>bad {bad}</div>
      <div>total {total}</div>
      <div>average {(good*1 + neutral*0 + bad*-1) / total}</div>
      <div>positive {(good / total) * 100}%</div>
    </div>
  )
}

export default App