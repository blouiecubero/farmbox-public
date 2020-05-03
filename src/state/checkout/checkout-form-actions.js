/**
 * Action: Checkout Form Actions
 * Description: This action is responsible for changing the values of the form for checkout
 */
import ErrorMessages from '../../components/pages/checkout/form-validation-utils/error-messages'

export const UPDATE_FORM = 'UPDATE_FORM';
export const VALIDATE_FORM = 'VALIDATE_FORM';
export const TOUCH_FIELDS = 'TOUCH_FIELDS';


const fieldsToBeChecked = [
   ['Address', 'ContactNumber', 'FullName', "City"],
   ['Address', 'ContactNumber', 'FullName', "City", 'PaymentMethod'],
]

export const updateForm = (value) => {
  console.log('updateForm:', value)
  return {
    type: UPDATE_FORM,
    value
  }
} 

export const validateForm = (formValues, page) => {
  let valid = true;

  page = page - 1

  fieldsToBeChecked[page].forEach((field) => {
    let eachField = formValues[field]
    if (!eachField.valid) {
      valid = false
    }
  })

  return {
    type: VALIDATE_FORM,
    value: valid
  }
}


export const touchAllFields = (formValues, page) => {

  page = page - 1

  fieldsToBeChecked[page].forEach((field) => {
    console.log('field', field)
    formValues[field]['touched'] = true
    formValues[field]['errorMessage'] = ErrorMessages[field]['noValue']
  })

  return {
    type: TOUCH_FIELDS,
    value: formValues
  }
}




