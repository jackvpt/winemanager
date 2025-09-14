import { faTrash } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import "./RecycleBinIcon.scss"

export default function RecycleBinIcon() {
  return (
    <div className="div__recycleBin">
      <FontAwesomeIcon icon={faTrash} size="lg" />
    </div>
  )
}
