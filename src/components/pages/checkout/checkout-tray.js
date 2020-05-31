import React, {useState, useEffect} from "react"
import { connect } from "react-redux"
import styled from "styled-components"
import { MobileMenu } from "../../../utils/device-sizes"
import { rem } from "../../../utils/style-functions"
import { PrimaryBtn } from "../../../utils/buttons"
import { StyledText, PriceTag } from "../../../utils/text-styles"
import { touchAllFields } from "../../../state/checkout/checkout-form-actions"
import { proceedByOnePage } from "../../../state/checkout/checkout-controls-actions"
import { validateForm } from "./form-validation-utils/validate-fields"
import { universalVariables } from "../../../utils/universal-variables"



const TrayLayer = styled.div`
  background: white;
  height: 80px;
  width: 100%;
  padding: ${rem(16)};
  box-shadow: 0px 0px 8px rgba(0, 0, 0, 0.1);
  position: fixed;
  bottom: 0;
  left: 0;
  display: flex;
  justify-content: space-between;
`

const TotalAmount = styled.div`
  display: flex;
  flex-direction: column;
  flex-basis: 50%;

  p {
    font-size: ${rem(12)};
    padding-left: 0;
    line-height: ${rem(24)};
  }
`

const CheckoutBtnWrapper = styled.div`
  flex-basis: 85%;
`

const CheckoutTray = ({
  basket,
  checkoutForm,
  touchAllFields,
  checkoutControls,
  onClick
}) => {
  const nextStep = () => {
    let page = checkoutControls.currentPage
    let valid = validateForm(checkoutForm.values, page)
    if (valid) {
      onClick()
    } else {
      touchAllFields(checkoutForm.values, page)
    }
  }

  const [totalPrice, setTotalPrice] = useState(0)
  const [subtotal, setSubtotal] = useState(0)

  useEffect(()=> {
    console.log('basket', basket)
    if (basket.basket.length > 0) {
      let total = basket.basket.length > 1 ? basket.basket.reduce((sum, current) => {
        let updatedSum
        if (typeof(sum) === 'object') { updatedSum = sum.count * sum.item.SKU_Final_Price } else updatedSum = sum
        return updatedSum + (current.count * current.item.SKU_Final_Price)
      }) : basket.basket[0].item.SKU_Final_Price * basket.basket[0].count

      setSubtotal(total)
      total += universalVariables.shippingFee
      setTotalPrice(total)
    }
    
  })

  return (
    <MobileMenu>
      <TrayLayer>
        <TotalAmount>
          <StyledText>Total Amount</StyledText>
          <PriceTag>{universalVariables.currency} {totalPrice}</PriceTag>
        </TotalAmount>
        <CheckoutBtnWrapper>
          <PrimaryBtn onClick={() => nextStep()} text="Proceed to Next Step" />
        </CheckoutBtnWrapper>
      </TrayLayer>
    </MobileMenu>
  )
}

const mapStateToProps = ({ checkoutForm, basket, checkoutControls }) => {
  return { checkoutForm, checkoutControls, basket }
}

const mapDispatchToProps = dispatch => {
  return {
    proceedByOnePage: (navState, body) => dispatch(proceedByOnePage(navState, body))
  }
}

export default connect(mapStateToProps, { ...mapDispatchToProps, touchAllFields })(
  CheckoutTray
)
