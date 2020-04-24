import React from "react"
import styled from "styled-components"
import { rem } from "../../utils/style-functions"
import { StyledText } from "../../utils/text-styles"


const SubtotalBody = styled.div`
  padding: ${rem(16)};
  display: flex;
  flex-direction: column;
  border: 1px solid #eeeeee;
  box-sizing: border-box;
  border-radius: 4px;
  background: white;
`
const SubtotalText = styled.div`
  font-size: ${rem(14)};
  font-weight: normal;
  display: flex;
  justify-content: space-between;
`

const Subtotal = ({shippingFee}) => {
  const subtotalPlaceholder = 1050

  return (
    <SubtotalBody>
      <SubtotalText>
        <StyledText
          style={{
            lineHeight: `${rem(24)}`,
            paddingLeft: "0",
            paddingBottom: `${rem(8)}`,
          }}
        >
          Subtotal
        </StyledText>
        <StyledText
          style={{
            lineHeight: `${rem(24)}`,
            paddingLeft: "0",
            paddingBottom: `${rem(8)}`,
          }}
        >
          PHP {subtotalPlaceholder.toString()}
        </StyledText>
      </SubtotalText>
      <SubtotalText>
        <StyledText
          style={{
            lineHeight: `${rem(24)}`,
            paddingLeft: "0",
            paddingBottom: `${rem(8)}`,
          }}
        >
          Shipping Fee
        </StyledText>
        <StyledText
          style={{
            lineHeight: `${rem(24)}`,
            paddingLeft: "0",
            paddingBottom: `${rem(8)}`,
          }}
        >
          {
            shippingFee ? 
            `PHP ${shippingFee.toString()}` : 
            'To be calculated...'
          }
          
        </StyledText>
      </SubtotalText>
      <SubtotalText
        style={{
          borderTop: "0.5px solid #EEEEEE",
          paddingTop: `${rem(8)}`,
        }}
      >
        <StyledText
          style={{
            lineHeight: `${rem(24)}`,
            paddingLeft: "0",
            fontWeight: "bold",
          }}
        >
          Total Amount
        </StyledText>
        <StyledText
          style={{
            lineHeight: `${rem(24)}`,
            paddingLeft: "0",
            fontWeight: "bold",
          }}
        >
          PHP {subtotalPlaceholder.toString()}
        </StyledText>
      </SubtotalText>
    </SubtotalBody>
  )
}

export default Subtotal 