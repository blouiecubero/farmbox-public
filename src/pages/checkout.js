import React, { useState, useEffect } from "react"
import { connect } from "react-redux"
import { navigate } from "gatsby"
import styled from "styled-components"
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
import { Container } from "../utils/containers"
import { saveOrder } from "../api/orders"
import {
  goBackOnePage,
  proceedByOnePage,
  initializePage,
} from "../state/checkout/checkout-controls-actions"
import Layout from "../components/layout"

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

const CheckoutPage = ({
  checkoutForm,
  checkoutControls,
  goBackOnePage,
  proceedByOnePage,
  basket,
}) => {
  const [backBtnText, setBackBtnText] = useState("")
  useEffect(() => {
    if (checkoutControls.currentPage < 1) {
      navigate("/")

      setBackBtnText("")
    } else {
      setBackBtnText(
        checkoutControls.pageState[checkoutControls.currentPage]["backBtnText"]
      )
    }
  })

  const backBtnFunc = () => {
    goBackOnePage(checkoutControls)
  }

  const proceedBtnFunc = () => {
    proceedByOnePage(checkoutControls, checkoutForm, basket)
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
              text={`Back to ${backBtnText}`}
            />
            <CheckoutIndicator />
            {subPages[checkoutControls.currentPage]}
            <CheckoutTray onClick={proceedBtnFunc} />
          </div>
        </MenuStyle>

        <CheckoutInfo>
          <CheckoutInfoDesktop
            onDeliveryClick={backBtnFunc}
            onClickProceed={proceedBtnFunc}
            page={checkoutControls.currentPage}
          />
        </CheckoutInfo>
      </Container>
    </Layout>
  )
}

const mapStateToProps = ({ checkoutForm, checkoutControls, basket }) => {
  return { checkoutForm, checkoutControls, basket }
}

const mapDispatchToProps = dispatch => {
  return {
    proceedByOnePage: (navState, body) =>
      dispatch(proceedByOnePage(navState, body)),
    goBackOnePage: navState => dispatch(goBackOnePage(navState)),
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(CheckoutPage)
