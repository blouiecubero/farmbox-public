const fieldsToBeChecked = [
  ["Address", "ContactNumber", "FullName", "City"],
  ["Address", "ContactNumber", "FullName", "City", "PaymentMethod"],
  ["Address", "ContactNumber", "FullName", "City", "PaymentMethod"],
]

export const validateForm = (formValues, page) => {
  let valid = true

  page = page - 1

  fieldsToBeChecked[page].forEach(field => {
    let eachField = formValues[field]
    if (!eachField.valid) {
      valid = false
    }
  })

  return valid
}
