import {API} from "aws-amplify"
import {apiName} from "./commons"

const path = "/products"


const getProducts = async () => {
  return API.get(apiName, path)
}

export { getProducts }
