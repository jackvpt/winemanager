import "./Home.scss"
import { useTranslation } from "react-i18next"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import Add from "../../components/Add/Add"
import WinesTable from "../../components/WinesTable/WinesTable"
import { getWines } from "../../features/winesSlice"
import { getCategories } from "../../features/categoriesSlice"
import logo from "../../assets/images/bottle_glass.webp"

export default function Home() {
  /** Translation function */
  const { t } = useTranslation()

  const dispatch = useDispatch()
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn)

  useEffect(() => {
    dispatch(getWines())
    dispatch(getCategories())
  }, [dispatch])

  return (
    <>
      {isLoggedIn ? (
        <>
          <Add />
          <WinesTable />
        </>
      ) : (
        <section className="section__loggedOut">
          <div className="section__loggedOut-image">
            <img src={logo} alt="bottle and glass"></img>
          </div>
          <h4>{t("login_invite")}</h4>
        </section>
      )}
    </>
  )
}
