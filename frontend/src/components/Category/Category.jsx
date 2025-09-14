/* eslint-disable react/prop-types */
import { faWineBottle } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import "./Category.scss"

export default function Category({ name, color }) {
  return (
    <div className="div__category">
      <div className="category-pill" style={{ backgroundColor: color }}>
        <FontAwesomeIcon icon={faWineBottle} />
      </div>
      <h2>{name}</h2>
    </div>
  )
}
