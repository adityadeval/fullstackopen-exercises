import { useState } from 'react'

const Button = (props) => {
    return (
      <button onClick={props.onClick}>
        {props.heading}
      </button>
    )
}

const Statistics = ({good, neutral, bad}) => {
  const total = good + bad + neutral
  if (total === 0) {
    return (
      <p>No feedback given</p>
    )
  } 
  else {
    return (
        <>
          <div> good {good}</div>
          <div> neutral {neutral}</div>
          <div> bad {bad}</div>
          <div> total {total}</div>
          <div> average {(good*1 + neutral*0 + bad*-1) / total}</div>
          <div> positive {(good / total)*100 + "%"}</div>
        </>
    )
  } 
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>give feedback</h1>
      <Button heading="good" onClick={() => setGood(good + 1)}/>
      <Button heading="neutral" onClick={() => setNeutral(neutral + 1)}/>
      <Button heading="bad" onClick={() => setBad(bad + 1)}/>

      <h1>statistics</h1>
      <Statistics good={good} neutral={neutral} bad={bad}/>
    </div>
  )
}

export default App