import React, { useState } from "react"
import { navigate } from "gatsby"
import styled from "styled-components"
import { MobileMenu, DesktopMenu, device } from "../utils/device-sizes"
import { BackBtnLink } from "../utils/buttons"
import { rem } from "../utils/style-functions"
import { CheckoutInfoDesktop } from "../components/pages/checkout/"
import {
  CheckoutIndicator,
  CheckoutTray,
  CheckoutFirstPage,
  CheckoutSecondPage,
  CheckoutThirdPage,
} from "../components/pages/checkout"

import Layout from "../components/layout"

const Container = styled.div`
  @media ${device("min", "laptop")} {
    display: flex;
    padding: ${rem(16)} ${rem(320)};
  }
`

const MenuStyle = styled.div`
  display: flex;
  flex-direction: column;
  padding: ${rem(16)};
  height: 100%;
  position: relative;
  flex: 1;
`

const CheckoutInfo = styled.div`
  flex: 1;
`

let initialState = {
  "1": {
    active: true,
    name: "Delivery",
    key: 1,
    backBtnText: "shopping list",
  },
  "2": {
    active: false,
    name: "Payment",
    key: 2,
    backBtnText: "shipping details",
  },
  "3": {
    active: false,
    name: "Review",
    key: 3,
    backBtnText: "payment information",
  },
}

const CheckoutPage = () => {
  const [checkoutNavState, setCheckoutNavState] = useState(initialState)
  const [currentNavState, setCurrentNavState] = useState(1)

  const backBtnFunc = () => {
    if (currentNavState === 1) {
      navigate("/")
    } else {
      let newState = { ...checkoutNavState }
      newState[currentNavState]["active"] = false

      setCheckoutNavState(newState)
      setCurrentNavState(currentNavState - 1)
    }
  }

  const proceedBtnFunc = () => {
    if (currentNavState === Object.keys(checkoutNavState).length) {
      navigate("/success")
    } else {
      const updatedNavState = currentNavState + 1
      setCurrentNavState(updatedNavState)

      let newState = { ...checkoutNavState }
      newState[updatedNavState]["active"] = true

      setCheckoutNavState(newState)
    }
  }

  const subPages = {
    1: <CheckoutFirstPage />,
    2: <CheckoutSecondPage onClick={backBtnFunc} />,
    3: <CheckoutThirdPage />,
  }

  return (
    <Layout>
      <Container>
        <MenuStyle>
          <div>
            <BackBtnLink
              onClick={backBtnFunc}
              style={{ color: "#555", marginBottom: `${rem(19)}` }}
              text={`Back to ${checkoutNavState[currentNavState]["backBtnText"]}`}
            />
            <CheckoutIndicator checkoutNavState={checkoutNavState} />
            {subPages[currentNavState]}
            <CheckoutTray onClick={proceedBtnFunc} />
          </div>
        </MenuStyle>

        <CheckoutInfo>
          <CheckoutInfoDesktop onDeliveryClick={backBtnFunc} onClickProceed={proceedBtnFunc} page={currentNavState} />
        </CheckoutInfo>
      </Container>
    </Layout>
  )
}

export default CheckoutPage
