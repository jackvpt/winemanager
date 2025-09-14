import "./Header.scss"
import { useTranslation } from "react-i18next"
import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { logout } from "./../../features/authSlice"
import logo from "../../assets/images/bottle_glass.webp"
import SwitchLanguage from "../SwitchLanguage/SwitchLanguage"
import { faArrowRightToBracket } from "@fortawesome/free-solid-svg-icons"
import { faUser } from "@fortawesome/free-solid-svg-icons"
import { faArrowRightFromBracket } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export default function Header() {
  const { t } = useTranslation()

  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn)
  const firstName = useSelector((state) => state.auth.firstName)
  const dispatch = useDispatch()
  return (
    <header>
      <div className="div__header">
        <Link to="/" className="div__logo">
          <img src={logo} alt="bottle and glass" width="40px"></img>
        </Link>
        <h1>{t("headerTitle")}</h1>
        <div className="div__account">
          {isLoggedIn && (
            <div className="div__account-user">
              <FontAwesomeIcon icon={faUser} className="header__icons" />
              <span>{firstName}</span>
            </div>
          )}
          {isLoggedIn ? (
            <div
              className="div__account-connection"
              onClick={() => dispatch(logout())}
            >
              <FontAwesomeIcon
                icon={faArrowRightFromBracket}
                className="header__icons"
              />
              {t("logout")}{" "}
            </div>
          ) : (
            <Link to="/login" className="div__account-connection">
              <FontAwesomeIcon
                icon={faArrowRightToBracket}
                className="header__icons"
              />
              {t("login")}{" "}
            </Link>
          )}
        </div>
      </div>
      <div className="div__switchLanguage">
        <SwitchLanguage />
      </div>
    </header>
  )
}
