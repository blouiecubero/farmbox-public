import Amplify, {API} from "aws-amplify"
import {header, processBody} from "./commons"
import awsmobile from "../aws-exports"

const apiName = awsmobile.aws_cloud_logic_custom[0].name
const path = "/products"

Amplify.configure(awsmobile);

const getProducts = async ({ body, basket }) => {

  let processedBody = processBody(body)
  processedBody["DeliveryDate"] = new Date().toISOString()

  let payload = {...processedBody, Items: [...basket.basket]}
  return API.post(apiName, path, { header, body: payload } )
}

export { getProducts }
