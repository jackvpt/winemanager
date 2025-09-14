import "./Login.scss"
import { useTranslation } from "react-i18next"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { loginUser } from "../../features/authSlice"
import { useNavigate } from "react-router-dom"

export default function Login() {
  /** Translation function */
  const { t } = useTranslation()
  
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loginIsSuccess, setLoginIsSuccess] = useState(true)

  const handleLogin = async (e) => {
    e.preventDefault()
    const userCredentials = { email, password }
    const response = await dispatch(loginUser(userCredentials))
    
    if (response.meta.requestStatus === "fulfilled") {
      setEmail("")
      setPassword("")
      navigate("/")
    } else {
      setLoginIsSuccess(false)
    }
  }

  return (
    <section className="section__login">
      <form className="form" onSubmit={handleLogin}>
        <p className="form-title">Connexion au compte</p>
        <div className="input-container">
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="input-container">
          <input
            type="password"
            placeholder={t("login_password")}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="submit">
        {t("login_loginButton")}
        </button>
        {!loginIsSuccess && (
          <div className="div__loginDenied"> {t("login_passwordEmail_error")}</div>
        )}
      </form>
    </section>
  )
}

