import React, { useState } from "react"
import { Link } from "gatsby"
import styled from "styled-components"
import { MobileMenu, DesktopMenu, device } from "../utils/device-sizes"
import { BackBtnLink } from "../utils/buttons"
import { rem } from "../utils/style-functions"
import {CheckoutIndicator} from "../components/pages/checkout"

import Layout from "../components/layout"

const MenuStyle = styled.div`
  display: flex;
  flex-direction: column;
  padding: ${rem(16)};
  height: 100vh;
`


const CheckoutPage = () => {
  const [checkoutNavState, setCheckoutNavState] = useState({
    "1": {
      active: true,
      name: 'Delivery',
      key: 1,
    },
    "2": {
      active: false,
      name: 'Payment',
      key: 2,
    },
    "3": {
      active: false,
      name: 'Review',
      key: 3,
    },
  })

  return (
    <Layout>
      <MenuStyle>
        <BackBtnLink style={{ color: "#555" }} text="Back to Shopping List" />
        <CheckoutIndicator checkoutNavState={checkoutNavState} />
        
        <p>Add tray here</p>
        <p>Welcome to page 2</p>
      </MenuStyle>
    </Layout>
  )
}

export default CheckoutPage
