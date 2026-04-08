import { useState } from "react"
import "./App.css"

function App() {
  const options = ["🪨", "📄", "✂️"]
  const [userScore, setUserScore] = useState(0)
  const [computerScore, setComputerScore] = useState(0)
  const [rounds, setRounds] = useState(0)
  const [message, setMessage] = useState("")
  const [computerMove, setComputerMove] = useState("")
  const [moveHistory, setMoveHistory] = useState([])
  const [streak, setStreak] = useState(0)

  const playRound = (userChoice) => {
    const computerChoice = options[Math.floor(Math.random() * options.length)]
    setComputerMove(computerChoice)
    setRounds((value) => value + 1)

    if (userChoice === computerChoice) {
      setMessage("Tie this round")
      setMoveHistory((history) => [
        `Round ${rounds + 1}: ${userChoice} vs ${computerChoice} - Tie`,
        ...history,
      ])
      setStreak(0)
      return
    }

    const userWins =
      (userChoice === "🪨" && computerChoice === "✂️") ||
      (userChoice === "📄" && computerChoice === "🪨") ||
      (userChoice === "✂️" && computerChoice === "📄")

    if (userWins) {
      setUserScore((score) => score + 1)
      setMessage("You won this round")
      setStreak((value) => value + 1)
      setMoveHistory((history) => [
        `Round ${rounds + 1}: ${userChoice} vs ${computerChoice} - You won`,
        ...history,
      ])
    } else {
      setComputerScore((score) => score + 1)
      setMessage("Computer won this round")
      setStreak(0)
      setMoveHistory((history) => [
        `Round ${rounds + 1}: ${userChoice} vs ${computerChoice} - Computer won`,
        ...history,
      ])
    }
  }

  const resetGame = () => {
    setUserScore(0)
    setComputerScore(0)
    setRounds(0)
    setMessage("")
    setComputerMove("")
    setMoveHistory([])
    setStreak(0)
  }

  return (
    <div>
      <h1>Rock Paper Scissors</h1>
      <p>Rounds played: {rounds}</p>
      <p>Computer: {computerScore}</p>
      <p>User: {userScore}</p>
      <p style={{ color: "red" }}>{message || "Pick a move to start"}</p>
      <p>Computer chose: {computerMove || "-"}</p>
      <div>
        {options.map((option) => (
          <button key={option} onClick={() => playRound(option)}>{option}</button>
        ))}
      </div>
      <p>Win streak: {streak}</p>
      <button onClick={resetGame}>Reset Game</button>
      <div>
        <h2>Move History</h2>
        {moveHistory.length === 0 ? (
          <p>No moves yet</p>
        ) : (
          <ul>
            {moveHistory.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App


