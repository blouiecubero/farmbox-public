import React from "react"
import styled from "styled-components"
import { MobileMenu, DesktopMenu, device } from "../../../utils/device-sizes"
import { rem } from "../../../utils/style-functions"
import { PrimaryBtn } from "../../../utils/buttons"
import { DeliveryAddress, Subtotal } from "../../../components/shared"

import { CustH3, CustSpan } from "../../../utils/text-styles"

import {
  FormContainer,
  FormSelect,
  FormOption,
  FormLabel,
  FormFieldContainer,
} from "../../../utils/form"

const CustFormFieldContainer = styled(FormFieldContainer)`
  display: flex;
  flex-direction: column;
  margin-top: ${rem(16)};
`

const BoldLabel = styled(FormLabel)`
  font-size: ${rem(12)};
  font-weight: bold;
  margin-bottom: ${rem(8)};
  display: block;
`

const SubInfo = styled.div`
  margin: ${rem(16)} 0;
`

const CheckoutSecondPage = ({onClick = () => {}}) => {

  const shippingFeePlaceholder = 50;
  return (
    <>
      <div>
        <CustH3>Your payment details please, and we're all set!</CustH3>
        <CustSpan>
          Make sure you review all of the details before you proceed to the next
          step.
        </CustSpan>
      </div>
      <FormContainer>
        <CustFormFieldContainer>
          <FormLabel
            htmlFor="city"
            style={{ fontSize: `${rem(12)}`, marginBottom: `${rem(8)}` }}
          >
            City/Municipality
          </FormLabel>
          <FormSelect id="city" name="city">
            <FormOption value="" disabled defaultValue hidden>
              Select a payment method
            </FormOption>
            <FormOption>Cash on Delivery (COD)</FormOption>
            <FormOption>Bank Transfer</FormOption>
            <FormOption>Debit / Credit Card</FormOption>
          </FormSelect>
        </CustFormFieldContainer>

        <SubInfo>
          <BoldLabel>DELIVERY ADDRESS</BoldLabel>
          <DeliveryAddress onClick={onClick} />
        </SubInfo>
        <SubInfo>
          <BoldLabel>PAYMENT BREAKDOWN</BoldLabel>
          <Subtotal shippingFee={shippingFeePlaceholder}/>
        </SubInfo>
      </FormContainer>
    </>
  )
}

export default CheckoutSecondPage
