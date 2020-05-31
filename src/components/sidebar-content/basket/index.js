import React, { useState, useEffect } from "react"
import { Link } from "gatsby"
import { connect } from "react-redux"
import styled from "styled-components"
import { toggleBasket } from "../../../state/controls/controls-actions"
import { initializePage } from "../../../state/checkout/checkout-controls-actions"
import SideBar from "../../../utils/sidebar"
import SideBarPortal from "../../../utils/portals/sidebar-portal"
import { rem } from "../../../utils/style-functions"
import { PrimaryBtn, BackBtnLink } from "../../../utils/buttons"
import { RemindToLogin, CheckoutItems } from "../../shared"
import { Subtotal } from "../../shared"
import { CheckoutList, CheckoutListBody } from "../../../utils/containers"

const MenuStyle = styled.div`
  display: flex;
  flex-direction: column;
  padding: ${rem(16)};
  position: relative;
  height: 100vh;
`

const BasketHeader = styled.h3`
  font-size: ${rem(16)};
  font-weight: bold;
  margin: ${rem(16)} 0;
`

const CheckoutBtnLayer = styled.div`
  background: white;
  height: 80px;
  width: 100%;
  padding: ${rem(16)};
  box-shadow: 0px 0px 8px rgba(0, 0, 0, 0.1);
  position: absolute;
  bottom: 0;
  left: 0;
`

const CheckoutLink = styled(Link)`
  text-decoration: none;
`

const BasketSideBar = styled(SideBar)`
  transform: ${({ controls }) =>
    controls.openBasket ? "translateX(0)" : "translateX(100%)"};
  right: 0;
  overflow: scroll;
  z-index: 1000;
`

const BasketMenu = ({ toggleBasket, controls, basket, initializePage }) => {
  const [showReminder, setShowReminder] = useState(true)

  const goToCheckout = () => {
    initializePage()
    toggleBasket()
  }

  return (
    <div>
      <SideBarPortal>
        <BasketSideBar controls={controls}>
          <MenuStyle>
            <BackBtnLink
              onClick={() => toggleBasket()}
              text={"Back to Shopping List"}
            />
            {/* <RemindToLogin
              show={showReminder}
              onClick={() => setShowReminder(false)}
            /> */}
            <BasketHeader>Your Basket</BasketHeader>

            {
              basket.basket.length > 0 ?
                <>
                  <Subtotal basket={basket}  />

                  <CheckoutList>
                    {
                      
                      basket.basket.map((item, index) => {
                      return (
                        <CheckoutListBody key={index}>
                          <CheckoutItems
                            formatType="basket"
                            item={item.item}
                            count={item.count}
                            key={index}
                          />
                        </CheckoutListBody>
                      )
                    })}
                  </CheckoutList>

                  <CheckoutBtnLayer>
                  
                    <CheckoutLink to="/checkout" onClick={() => goToCheckout()}>
                      <PrimaryBtn text={"Proceed to Checkout"} />
                    </CheckoutLink>
                  </CheckoutBtnLayer>
                </>
                :
                <BasketHeader>Is Empty... </BasketHeader>
            }
            
          </MenuStyle>
        </BasketSideBar>
      </SideBarPortal>
    </div>
  )
}

const mapStateToProps = ({ controls, basket }) => {
  return { controls, basket }
}

export default connect(mapStateToProps, { toggleBasket, initializePage })(
  BasketMenu
)
