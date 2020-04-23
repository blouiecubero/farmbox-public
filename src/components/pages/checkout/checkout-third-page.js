import React from "react"
import styled from "styled-components"
import { MobileMenu, DesktopMenu, device } from "../../../utils/device-sizes"
import { rem } from "../../../utils/style-functions"
import { PrimaryBtn } from "../../../utils/buttons"
import { CustH3, CustSpan, CustLabel } from "../../../utils/text-styles"


const CheckoutThirdPage = () => {
    return (
        <div>
          <CustH3>Review your Order</CustH3>
          <CustSpan>Make sure you review all of the details before you confirm your order.</CustSpan>
        </div>
    )
}

export default CheckoutThirdPage