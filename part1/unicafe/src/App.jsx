import { useState } from 'react'

const Button = ({heading, score, updateScore}) => {
  const newScore = score + 1
    return (
      <button onClick={ () => {updateScore(newScore)} }>
        {heading}
      </button>
    )
}

const StatisticLine = (props) => {
  return (
    <tr>
      <td>{props.text}</td>
      <td>{props.value}</td>
    </tr>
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
        <table>
          <tbody>
            <StatisticLine text="good" value={good}/>
            <StatisticLine text="neutral" value={neutral}/>
            <StatisticLine text="bad" value={bad}/>
            <StatisticLine text="total" value={total}/>
            <StatisticLine text="average" value={(good*1 + neutral*0 + bad*-1) / total}/>
            <StatisticLine text="positive" value={(good / total)*100 + "%"}/>
          </tbody>
        </table>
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
      <Button heading="good" score={good} updateScore={setGood}/>
      <Button heading="neutral" score={neutral} updateScore={setNeutral}/>
      <Button heading="bad" score={bad} updateScore={setBad}/>

      <h1>statistics</h1>
      <Statistics good={good} neutral={neutral} bad={bad}/>
    </div>
  )
}

export default App