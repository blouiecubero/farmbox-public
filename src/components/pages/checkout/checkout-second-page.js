import React, { useState, useEffect } from "react"
import { connect } from "react-redux"
import styled from "styled-components"
import { MobileMenu } from "../../../utils/device-sizes"
import { rem } from "../../../utils/style-functions"
import { DeliveryAddress, Subtotal } from "../../../components/shared"
import { updateForm } from "../../../state/checkout/checkout-form-actions"
import ValidateFields from "./form-validation-utils"

import { H3, Span, BoldLabel } from "../../../utils/text-styles"

import {
  FormContainer,
  FormSelect,
  FormOption,
  FormFieldContainer,
  FormLabel,
  FormErrorIndicator
} from "../../../utils/form"

const CustFormFieldContainer = styled(FormFieldContainer)`
  display: flex;
  flex-direction: column;
  margin-top: ${rem(16)};
`

const SubInfo = styled.div`
  margin: ${rem(16)} 0;
`

const CheckoutSecondPage = ({
  checkoutForm,
  updateForm,
  basket,
  onClick = () => {},
}) => {
  const [PaymentMethod, setPaymentMethod] = useState({
    value: "",
    touched: false,
    valid: false,
    errorMessage: "",
    field: "PaymentMethod",
  })

  useEffect(() => {
    if (!PaymentMethod.value) {
      setPaymentMethod(checkoutForm.values.PaymentMethod)
    }
  })

  const shippingFeePlaceholder = 50
  return (
    <>
      <div>
        <H3>Your payment details please, and we're all set!</H3>
        <Span>
          Make sure you review all of the details before you proceed to the next
          step.
        </Span>
      </div>
      <FormContainer>
        <CustFormFieldContainer>
          <FormLabel
            htmlFor="city"
            style={{ fontSize: `${rem(12)}`, marginBottom: `${rem(8)}` }}
          >
            City/Municipality
          </FormLabel>
          <FormSelect id="PaymentMethod" name="PaymentMethod"  error={!PaymentMethod.valid && PaymentMethod.touched} value={PaymentMethod.value} onChange={e => {
              setPaymentMethod(
                ValidateFields({
                  ...PaymentMethod,
                  value: e.target.value,
                },updateForm)
              )
            }}>
            <FormOption
              disabled={PaymentMethod.touched && PaymentMethod.value !== ""}
              hidden={PaymentMethod.touched && PaymentMethod.value !== ""}
            >
              Select a payment method
            </FormOption>
            <FormOption>Cash on Delivery (COD)</FormOption>
            <FormOption>Bank Transfer</FormOption>
            {/* <FormOption>Debit / Credit Card</FormOption> */}
          </FormSelect>
          <FormErrorIndicator error={!PaymentMethod.valid}>
            {PaymentMethod.errorMessage}
          </FormErrorIndicator>
        </CustFormFieldContainer>
        <MobileMenu>
          <SubInfo>
            <BoldLabel>DELIVERY ADDRESS</BoldLabel>
            <DeliveryAddress onClick={onClick} />
          </SubInfo>
          <SubInfo>
            <BoldLabel>PAYMENT BREAKDOWN</BoldLabel>
            <Subtotal basket={basket} shippingFee={shippingFeePlaceholder} />
          </SubInfo>
        </MobileMenu>
      </FormContainer>
    </>
  )
}

const mapStateToProps = ({ basket, checkoutForm }) => {
  return { basket, checkoutForm }
}

export default connect(mapStateToProps, { updateForm })(CheckoutSecondPage)
