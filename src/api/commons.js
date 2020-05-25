import config from "../aws-exports"

export const header = {
  "Content-Type": "application/json",
}

export const processBody = (body) => {
    let processedBody = {}
    Object.keys(body).forEach(eachField => {
        if(body[eachField].value !== "") {
            processedBody[eachField] = body[eachField].value

        }
    })  

    return processedBody
}

export const apiName = config.aws_cloud_logic_custom[0].name
 