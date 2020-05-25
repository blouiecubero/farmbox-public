import React, {useState, useEffect} from "react"
import { connect } from "react-redux"
import styled from "styled-components"
import { rem } from "../../../utils/style-functions"
import { PrimaryBtn } from "../../../utils/buttons"
import { DeliveryAddress, Subtotal } from "../../../components/shared"
import { BoldLabel, Label } from "../../../utils/text-styles"
import { DesktopMenu } from "../../../utils/device-sizes"
import { touchAllFields } from "../../../state/checkout/checkout-form-actions"
import { validateForm } from "./form-validation-utils/validate-fields"


const SubInfo = styled.div`
  margin: ${rem(16)} 0;
  display: ${({ show }) => (show ? "block" : "none")};
`

const CheckoutInfoDesktopContainer = styled.div`
  background: #fafafa;
  padding: ${rem(24)};
  margin-top: 18rem;
`

const PaymentMethodInfo = styled.div`
  padding: ${rem(16)};
  border: 1px solid #eeeeee;
  box-sizing: border-box;
  border-radius: 4px;
  background: white;
`

const CheckoutInfoDesktop = ({
  page,
  shippingFee,
  checkoutForm,
  touchAllFields,
  basket,
  onDeliveryClick = () => {},
  onClickProceed = () => {},
}) => {

  let [paymentMethod, setPaymentMethod] = useState('')

  useEffect(() => {
    setPaymentMethod(checkoutForm.values.PaymentMethod.value)
  })

  const nextStep = () => {
    let valid = validateForm(checkoutForm.values, page)

    if (valid) {
      onClickProceed()
    } else {
      touchAllFields(checkoutForm.values,page)
    }
  }

  return (
    <DesktopMenu>
      <CheckoutInfoDesktopContainer>
        <SubInfo show={page >= 2}>
          <BoldLabel>DELIVERY ADDRESS</BoldLabel>
          <DeliveryAddress showEdit={page <= 2} onClick={onDeliveryClick} />
        </SubInfo>

        <SubInfo show={page === 3}>
          <BoldLabel>PAYMENT METHOD</BoldLabel>
          <PaymentMethodInfo>
            <Label style={{ fontSize: `${rem(14)}` }}>
              {paymentMethod}
            </Label>
          </PaymentMethodInfo>
        </SubInfo>

        <SubInfo show={page >= 1}>
          <BoldLabel>PAYMENT BREAKDOWN</BoldLabel>
          <Subtotal basket={basket} shippingFee={shippingFee} />
        </SubInfo>

        <PrimaryBtn
          onClick={() => nextStep()}
          text="Proceed to Next Step"
        />
      </CheckoutInfoDesktopContainer>
    </DesktopMenu>
  )
}

const mapStateToProps = ({ basket, checkoutForm }) => {
  return {basket,checkoutForm}
}

export default connect(mapStateToProps, {touchAllFields})(CheckoutInfoDesktop)
