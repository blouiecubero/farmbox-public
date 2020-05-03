import ErrorMessages from './error-messages'

const ValidateField = (input, callback = () => {}) => {

  input.touched = true
  if (!input.value) {
    input.valid = false
    input.errorMessage = ErrorMessages[input.field]['noValue']
    callback(input)
    return input
  }

  input.valid = true
  input.errorMessage = ""
  callback(input)
  return input
}

export default ValidateField
