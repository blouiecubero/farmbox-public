import React from "react"
import styled from "styled-components"
import { rem } from "../../../utils/style-functions"
import { NavText } from "../../../utils/text-styles"


const SubtotalBody = styled.div`
  padding: ${rem(16)};
  display: flex;
  flex-direction: column;
  border: 1px solid #eeeeee;
  box-sizing: border-box;
  border-radius: 4px;
`
const SubtotalText = styled.div`
  font-size: ${rem(14)};
  font-weight: normal;
  display: flex;
  justify-content: space-between;
`

const Subtotal = () => {
  const subtotalPlaceholder = 1050

  return (
    <SubtotalBody>
      <SubtotalText>
        <NavText
          style={{
            lineHeight: `${rem(24)}`,
            paddingLeft: "0",
            paddingBottom: `${rem(8)}`,
          }}
        >
          Subtotal
        </NavText>
        <NavText
          style={{
            lineHeight: `${rem(24)}`,
            paddingLeft: "0",
            paddingBottom: `${rem(8)}`,
          }}
        >
          PHP {subtotalPlaceholder.toString()}
        </NavText>
      </SubtotalText>
      <SubtotalText>
        <NavText
          style={{
            lineHeight: `${rem(24)}`,
            paddingLeft: "0",
            paddingBottom: `${rem(8)}`,
          }}
        >
          Shipping Fee
        </NavText>
        <NavText
          style={{
            lineHeight: `${rem(24)}`,
            paddingLeft: "0",
            paddingBottom: `${rem(8)}`,
          }}
        >
          To be calculated...
        </NavText>
      </SubtotalText>
      <SubtotalText
        style={{
          borderTop: "0.5px solid #EEEEEE",
          paddingTop: `${rem(8)}`,
        }}
      >
        <NavText
          style={{
            lineHeight: `${rem(24)}`,
            paddingLeft: "0",
            fontWeight: "bold",
          }}
        >
          Total Amount
        </NavText>
        <NavText
          style={{
            lineHeight: `${rem(24)}`,
            paddingLeft: "0",
            fontWeight: "bold",
          }}
        >
          PHP {subtotalPlaceholder.toString()}
        </NavText>
      </SubtotalText>
    </SubtotalBody>
  )
}

export default Subtotal 