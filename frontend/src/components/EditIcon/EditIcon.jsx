import { faPenToSquare } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import "./EditIcon.scss"

export default function EditIcon() {
  return (
    <div className="div__edit">
      <FontAwesomeIcon icon={faPenToSquare} size="lg" />{" "}
    </div>
  )
}
