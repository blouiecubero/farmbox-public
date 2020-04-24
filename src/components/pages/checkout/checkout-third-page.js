import React from "react"
import { connect } from "react-redux"
import styled from "styled-components"
import { MobileMenu, DesktopMenu, device } from "../../../utils/device-sizes"
import { rem } from "../../../utils/style-functions"
import { PrimaryBtn } from "../../../utils/buttons"
import { CustH3, CustSpan, CustLabel } from "../../../utils/text-styles"
import { CheckoutList, CheckoutListBody } from "../../../utils/containers"
import { CheckoutItems } from "../../shared"
import { FormContainer, CustFormFieldContainer } from "../../../utils/form"

const CheckoutThirdPage = ({ basket }) => {
    console.log('basket',basket)
  return (
    <>
      <CustH3>Review your Order</CustH3>
      <CustSpan>
        Make sure you review all of the details before you confirm your order.
      </CustSpan>

      <CheckoutList>
        {basket.basket.map((item, index) => {
          return (
            <CheckoutListBody key={index}>
              <CheckoutItems formatType="basket" item={item} key={index} />
            </CheckoutListBody>
          )
        })}
      </CheckoutList>
    </>
  )
}

const mapStateToProps = ({ basket }) => {
  return { basket }
}

export default connect(mapStateToProps)(CheckoutThirdPage)
