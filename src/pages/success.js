import React from "react"
import styled from "styled-components"
import { rem } from "../utils/style-functions"
import { H3, CustLabel } from "../utils/text-styles"
import { Container } from "../utils/containers"
import { device } from "../utils/device-sizes"

import Layout from "../components/layout"
import {
  DeliveryAddress,
  Subtotal,
  SocialMediaGrouping
} from "../components/shared"
import {
  SuccessOrder,
  ModeOfPayment,
  CheckoutListComplete,
} from "../components/pages/success"

const MenuStyle = styled.div`
  display: flex;
  flex-direction: column;
  padding: ${rem(16)};
  height: 100%;
  position: relative;
  flex: 1;
`


const DesktopDivContainer = styled.div`
  display: flex;
  flex-direction: column-reverse;
  margin-bottom: ${rem(12)};
  @media ${device("min", "laptop")} {
    flex-direction: row;
    align-items: start;
  }
`

const DesktopDivCol = styled.div`
  @media ${device("min", "laptop")} {
    flex: 1;
  }
`

const Left = styled(DesktopDivCol)`
  @media ${device("min", "laptop")} {
    padding-right: ${rem(16)};
  }
`

const Right = styled(DesktopDivCol)`
  @media ${device("min", "laptop")} {
    padding-left: ${rem(16)};
  }
`

const SuccessPage = ({location = {}}) => {
  const {state} = location
  const { body = {}, basket = [] } = state ? state : {};
  const { PaymentMethod = {} } = body;
  const orderNumberPlaceholder = ""

  return (
    <Layout>
      <Container>
        <MenuStyle>
          {
            basket.basket ?
            <>
            <SuccessOrder orderNumber={orderNumberPlaceholder} />
            <H3 style={{ margin: `${rem(16)} 0` }}>Order Summary</H3>
            <DesktopDivContainer>
              <Left>
                <CheckoutListComplete basket={basket} />
              </Left>
              <Right>
                <DeliveryAddress checkoutForm={body} showEdit={false} />
                <ModeOfPayment mode={PaymentMethod.value} />
                <Subtotal basket={basket}/>
              </Right>
            </DesktopDivContainer>
            </> :
            <>
              <H3 style={{ margin: `${rem(16)} 0`, textAlign: 'center' }}>You haven't ordered anything yet.</H3>
            </>

          }
         

          <CustLabel>
            For any questions regarding your order, you may reach out through:
          </CustLabel>

          <SocialMediaGrouping style={{ margin: "auto" }} />
        </MenuStyle>
      </Container>
    </Layout>
  )
}

export default SuccessPage
