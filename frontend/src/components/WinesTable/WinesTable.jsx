import { useSelector } from "react-redux"
import Category from "../Category/Category"
import Wines from "../Wines/Wines"
import "./WinesTable.scss"

export default function WinesTable() {


  const categoriesContent = useSelector((state) => state.categories)
  const categoriesIsLoading = useSelector((state) => state.categories.isLoading)
  const categoriesError = useSelector((state) => state.categories.error)
  console.log("categoriesData :>> ", categoriesContent)

  if (categoriesIsLoading) {
    return "loading..."
  }

  if (categoriesError) {
    return categoriesError
  }

  const categories = categoriesContent.data

  return (
    <>
      {categories.map((category) => (
        <section className="div__wines" key={category.name}>
          <Category name={category.name} color={category.color} />
          <Wines category={category.name} />
        </section>
      ))}
    </>
  )
}
