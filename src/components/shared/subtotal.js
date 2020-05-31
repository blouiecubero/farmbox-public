import React, {useState,useEffect} from "react"
import {connect} from "react-redux"
import styled from "styled-components"
import { rem } from "../../utils/style-functions"
import { StyledText } from "../../utils/text-styles"
import { universalVariables } from '../../utils/universal-variables'


const SubtotalBody = styled.div`
  padding: ${rem(16)};
  display: block;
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

const Subtotal = ({ basket}) => {
  const [totalPrice, setTotalPrice] = useState(0)
  const [subtotal, setSubTotal] = useState(0)
  useEffect(()=> {
    if (basket.basket.length > 0) {
      let total = basket.basket.length > 1 ? basket.basket.reduce((sum, current) => {
        let updatedSum
        if (typeof(sum) === 'object') { updatedSum = sum.count * sum.item.SKU_Final_Price } else updatedSum = sum
        return updatedSum + (current.count * current.item.SKU_Final_Price)
      }) : basket.basket[0].item.SKU_Final_Price * basket.basket[0].count
      
      setSubTotal(total)
      total += universalVariables.shippingFee
      setTotalPrice(total)
    }
    
  })
  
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
          {universalVariables.currency} {subtotal.toString()}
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
            `${universalVariables.currency} ${universalVariables.shippingFee.toString()}` 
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
          {universalVariables.currency} {totalPrice.toString()}
        </StyledText>
      </SubtotalText>
    </SubtotalBody>
  )
}


export default Subtotal