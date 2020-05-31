import {API} from "aws-amplify"
import {header, processBody, apiName} from "./commons"

const path = "/orders"


const saveOrder = async ({ body, basket }) => {
  console.log('saveOrder body', body)

  let processedBody = processBody(body)
  processedBody["DeliveryDate"] = new Date().toISOString()

  let payload = {...processedBody, Items: [...basket.basket]}
  return API.post(apiName, path, { header, body: payload } )
}

export { saveOrder }
