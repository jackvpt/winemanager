import "./Add.scss"
import { useState, useEffect, useRef } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useTranslation } from "react-i18next"
import { selectWine, postWine, updateWine } from "../../features/winesSlice"
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export default function Add() {
  /** Translation constant */
  const { t } = useTranslation()

  /** Tab behavior */
  const firstElementRef = useRef(null) // First focusable element
  const lastElementRef = useRef(null) // Last focusable element

  const handleKeyDown = (event) => {
    if (event.key === "Tab") {
      if (event.shiftKey) {
        // "Shift + Tab" on first élément
        if (document.activeElement === firstElementRef.current) {
          event.preventDefault()
          lastElementRef.current.focus()
        }
      } else {
        // "Tab" on last élément
        if (document.activeElement === lastElementRef.current) {
          event.preventDefault()
          firstElementRef.current.focus()
        }
      }
    }
  }
  /** Get wine categories */
  const categoriesContent = useSelector((state) => state.categories)
  const categoriesIsLoading = useSelector((state) => state.categories.isLoading)
  const categoriesError = useSelector((state) => state.categories.error)

  /** Get selected wine by EditIcon */
  const selectedWine = useSelector((state) => state.wines.selectedWine)

  const [formData, setFormData] = useState({
    category: "",
    appellation: "",
    name: "",
    year: "",
    quantity: "",
    meal: "",
  })

  const [lastAdded, setLastAdded] = useState({
    category: "",
    appellation: "",
    name: "",
    year: "",
    quantity: "",
    meal: "",
  })

  const dispatch = useDispatch()

  const [addIsActive, setAddIsActive] = useState(false)

  const [successMessageVisible, setSuccessMessageVisible] = useState({
    active: false,
    text: "",
  })

  useEffect(() => {
    if (categoriesContent.data.length > 0 && !formData.category) {
      setFormData((prevData) => ({
        ...prevData,
        category: lastAdded.category
          ? lastAdded.category
          : categoriesContent.data[0].name,
      }))
    }
    if (selectedWine) {
      setFormData({
        category: selectedWine.category,
        appellation: selectedWine.appellation,
        name: selectedWine.name,
        year: selectedWine.year,
        quantity: selectedWine.quantity,
        meal: selectedWine.meal,
      })
      setAddIsActive(true)
    }
  }, [
    categoriesContent.data,
    formData.category,
    lastAdded.category,
    selectedWine,
  ])

  if (categoriesIsLoading || categoriesError) return

  const categories = categoriesContent.data

  /** Form data change */
  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === "category") {
      dispatch(selectWine({ ...selectedWine, category: value }))
    }
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  /** Add & Update wine */
  const handleAddUpdateWine = async (e) => {
    e.preventDefault()

    if (selectedWine) {
      /** Update Wine */
      if (!selectedWine._id) return

      const updatedWine = { ...formData }
      updatedWine._id = selectedWine._id
      await dispatch(updateWine({ id: selectedWine._id, updatedWine }))
      setSuccessMessageVisible({
        active: true,
        text: `${formData.name} modifié`,
      })
    } else {
      /** Add Wine */
      /** Set last wine added */
      setLastAdded({ ...formData })

      await dispatch(postWine(formData))

      setSuccessMessageVisible({
        active: true,
        text: `${formData.quantity} bouteille${
          formData.quantity > 1 ? "s" : ""
        } de ${formData.name} ajoutée${formData.quantity > 1 ? "s" : ""}`,
      })

      /** Reset form except category */
      setFormData({
        appellation: "",
        name: "",
        year: "",
        quantity: "",
        meal: "",
      })
    }
    setTimeout(() => {
      setSuccessMessageVisible({ active: false })
    }, 5000)
  }

  function handleActiveButton() {
    setAddIsActive(!addIsActive)
    if (addIsActive) {
      dispatch(selectWine(null))
      setFormData({
        appellation: "",
        name: "",
        year: "",
        quantity: "",
        meal: "",
      })
    }
  }

  return (
    <section className="div__add">
      <div
        className={`btn__add ${addIsActive ? "active" : "inactive"}`}
        onClick={handleActiveButton}
      >
        {addIsActive ? t("add_close") : t("add_add")}
      </div>
      {addIsActive && (
        <form
          className="div__form"
          onSubmit={handleAddUpdateWine}
          onKeyDown={handleKeyDown}
        >
          <div className="div__form-category">
            <label>{t("add_category")}</label>
            <select
              ref={firstElementRef} // First focusable element (for tab behavior)
              className="ipt__category"
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categories.map((category) => (
                <option key={category._id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div className="div__form-appellation">
            <label>{t("add_appellation")}</label>
            <input
              className="ipt__appellation"
              name="appellation"
              type="text"
              value={formData.appellation}
              onChange={handleChange}
              required
            />
          </div>
          <div className="div__form-name">
            <label>{t("add_name")}</label>
            <input
              className="ipt__name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="div__form-year-quantity">
            <div className="div__form-year">
              <label>{t("add_year")}</label>
              <input
                className="ipt__year"
                name="year"
                type="number"
                min={1900}
                max={2100}
                value={formData.year}
                onChange={handleChange}
              ></input>
            </div>
            <div className="div__form-quantity">
              <label>{t("add_quantity")}</label>
              <input
                className="ipt__quantity"
                name="quantity"
                type="number"
                min={0}
                max={999}
                value={formData.quantity}
                onChange={handleChange}
              ></input>
            </div>
          </div>
          <div className="div__form-meal">
            <label>{t("add_meal")}</label>
            <input
              className="ipt__meal"
              name="meal"
              type="text"
              value={formData.meal}
              onChange={handleChange}
            ></input>
          </div>
          <div>
            <button
              ref={lastElementRef} // Last focusable element (for tab behavior)
              type="submit"
            >
              {selectedWine ? t("add_update") : t("add_add") }
            </button>
          </div>
          {successMessageVisible.active && (
            <div
              className={`div__addSuccess ${
                successMessageVisible.active ? "visible" : ""
              }`}
            >
              <span className="div__addSuccess-icon">
                <FontAwesomeIcon icon={faCircleCheck} size="lg" />
              </span>
              {successMessageVisible.text}
            </div>
          )}
        </form>
      )}
    </section>
  )
}
