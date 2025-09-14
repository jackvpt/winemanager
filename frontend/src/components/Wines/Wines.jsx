import { useSelector } from "react-redux"
import Wine from "../Wine/Wine"
import PropTypes from "prop-types"
import "./Wines.scss"

Wines.propTypes = {
  category: PropTypes.string.isRequired,
}

export default function Wines({ category }) {
  const winesContent = useSelector((state) => state.wines)
  const winesIsLoading = useSelector((state) => state.wines.isLoading)
  const winesError = useSelector((state) => state.wines.error)
  console.log("winesData :>> ", winesContent)

  if (winesIsLoading) {
    return <div>Loading...</div>
  }

  if (winesError) {
    return winesError
  }

  const wines = winesContent.data.filter((wine) => wine.category === category)
console.log('wines :>> ', wines);
  return (
    <>
      {wines.length>0 ?
        wines.map((wine) => (
          <Wine key={wine._id} wine={wine} />
        )):(
          <div className="div__none">Aucun</div>
        )}
    </>
  )
}
