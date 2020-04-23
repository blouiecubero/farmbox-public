import React from "react"
import styled from "styled-components"
import { MobileMenu, DesktopMenu, device } from "../../../utils/device-sizes"
import { rem } from "../../../utils/style-functions"
import { PrimaryBtn } from "../../../utils/buttons"
import { CustH3, CustSpan, CustLabel } from "../../../utils/text-styles"


const CheckoutFirstPage = () => {
    return (
        <div>
          <CustH3>Tell us where to ship your order</CustH3>
          <CustSpan>We need these details so we know where we can ship your item.</CustSpan>
        </div>
    )
}

export default CheckoutFirstPage