import "./SwitchLanguage.scss"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { change } from "../../features/languagesSlice"
import { useTranslation } from "react-i18next"
import flag_france from "../../assets/images/flag_france.png"
import flag_uk from "../../assets/images/flag_uk.png"

export default function SwitchLanguage() {
  const dispatch = useDispatch()
  const currentLanguage = useSelector((state) => state.language.data)

  const {
    t,
    i18n: { changeLanguage, language },
  } = useTranslation()
  //   const [currentLanguage, setCurrentLanguage] = useState(language)

  //   const handleChangeLanguage = () => {
  //     const newLanguage = currentLanguage === "en" ? "fr" : "en"
  //     setCurrentLanguage(newLanguage)
  //     changeLanguage(newLanguage)
  //   }

  function handleLanguageChange() {
    const newLanguage = currentLanguage === "en" ? "fr" : "en"
    dispatch(change(currentLanguage === "en" ? "fr" : "en"))
    changeLanguage(newLanguage)
  }

  return (
    <>
      <div className="div__switch">
        <div className="input-switch">
          <label htmlFor="switchy">
            <span>
              <img src={flag_france} alt="french" height="10px"></img>
            </span>
            <span>FR</span>
          </label>
          <input
            type="checkbox"
            id="switchy"
            className="input"
            onClick={handleLanguageChange}
          />
          <label htmlFor="switchy" className="switch"></label>
          <label htmlFor="switchy">
            <span>EN</span>
            <span>
              <img src={flag_uk} alt="united kingdom" height="10px"></img>
            </span>
          </label>
        </div>
      </div>
    
    </>
  )
}
