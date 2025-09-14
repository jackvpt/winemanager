import "./Wine.scss"
import { useDispatch } from "react-redux"
import { selectWine, updateWine, deleteWine } from "../../features/winesSlice"
import EditIcon from "../EditIcon/EditIcon"
import RecycleBinIcon from "../RecycleBinIcon/RecycleBinIcon"
import PropTypes from "prop-types"
import { faCirclePlus } from "@fortawesome/free-solid-svg-icons"
import { faCircleMinus } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

Wine.propTypes = {
  wine: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    appellation: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    year: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
    meal: PropTypes.string.isRequired,
  }).isRequired,
}

export default function Wine({ wine }) {
  const dispatch = useDispatch()

  const handleUpdateWine = (wine) => {
    dispatch(selectWine(wine))
  }

  const handleDeleteWine = async (event) => {
    const wineId = event.currentTarget.getAttribute("data-id")
    await dispatch(deleteWine(wineId))
  }

  const handleUpdateQuantity = async (wine, update) => {
    const updatedWine = {
      ...wine,
      quantity: wine.quantity + update,
    }
    await dispatch(updateWine({ id: wine._id, updatedWine }))
    console.log("wineId :>> ", updatedWine)
  }

  return (
    <article id={`article_${wine._id}`}>
      <div className="div__appellation">{wine.appellation}</div>
      <div className="div__name">{wine.name}</div>
      <div className="div__year">{wine.year}</div>
      <div className="div__quantity">
        <div
          // className="div__quantity-remove-inactive"
          className={`div__quantity-remove${wine.quantity>0 ? "" : "-inactive"}`}
          onClick={() => handleUpdateQuantity(wine, -1)}
        >
          <FontAwesomeIcon icon={faCircleMinus} size="xl" />
        </div>

        {wine.quantity}
        <div
          className="div__quantity-add"
          onClick={() => handleUpdateQuantity(wine, 1)}
        >
          <FontAwesomeIcon icon={faCirclePlus} size="xl" />
        </div>
      </div>
      <div className="div__meal">{wine.meal}</div>
      <div className="div__update-delete">
        <div
          className="div__update"
          data-id={wine._id}
          onClick={() => handleUpdateWine(wine)}
        >
          <EditIcon />
        </div>
        <div
          className="div__delete"
          data-id={wine._id}
          onClick={handleDeleteWine}
        >
          <RecycleBinIcon />
        </div>
      </div>
    </article>
  )
}
