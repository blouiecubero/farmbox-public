import React from "react"
import styled from "styled-components"
import { MobileMenu, DesktopMenu, device } from "../../../utils/device-sizes"
import { rem } from "../../../utils/style-functions"
import { PrimaryBtn } from "../../../utils/buttons"
import { CustH3, CustSpan, CustLabel } from "../../../utils/text-styles"


const CheckoutSecondPage = () => {
    return (
        <div>
          <CustH3>Your payment details please, and we're all set!</CustH3>
          <CustSpan>Make sure you review all of the details before you proceed to the next step.</CustSpan>
        </div>
    )
}

export default CheckoutSecondPage