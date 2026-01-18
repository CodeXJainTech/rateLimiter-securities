import { Turnstile } from '@marsidev/react-turnstile'
import axios from 'axios'
import { useState, type SetStateAction } from 'react'
import "./App.css"

function App() {
  const [token, setToken] = useState<string>("")

  return (
    <>
    <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)', }}>
      <input placeholder='OTP'></input>
      <input placeholder='New password'></input>

      <Turnstile onSuccess={(token: SetStateAction<string>) => {
        setToken(token)
      }} siteKey='0x4AAAAAACNLryACy5aLXHPO' />

      <button onClick={() => {
        axios.post("http://localhost:3000/reset-password", {
          email: "anchal@gmail.com",
          otp: "123456",
          token: token,
        })
      }}>Update password</button>
    </div>
    </>
  )
}

export default App