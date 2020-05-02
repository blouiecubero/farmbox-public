import Amplify, {API} from "aws-amplify"
import {header} from "./commons"
import awsmobile from "../aws-exports"
const apiName = awsmobile.aws_cloud_logic_custom[0].name
const path = "/orders"

console.log('configuring amplify')
console.log('awsmobile', awsmobile)
Amplify.configure(awsmobile);

const saveOrder = async ({ body }) => {
  console.log("start saveOrder..")

  return API.post(apiName, path, { header, body } )

}

export { saveOrder }
