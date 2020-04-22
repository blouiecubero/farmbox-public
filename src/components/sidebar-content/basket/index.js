import React, { useState } from "react"
import { Link } from "gatsby"
import { ArrowLeft } from "../../../utils/icons"
import { connect } from "react-redux"
import styled from "styled-components"
import { toggleBasket } from "../../../state/controls/controls-actions"
import { NavText } from "../../../utils/text-styles"
import SideBar from "../../../utils/sidebar"
import SideBarPortal from "../../../utils/portals/sidebar-portal"
import { rem } from "../../../utils/style-functions"
import { PrimaryBtn, BackBtnLink } from "../../../utils/buttons"
import RemindToLogin from "./RemindToLogin"
import CheckoutItems from "./CheckoutItems"
import Subtotal from "./Subtotal"

const MenuStyle = styled.div`
  display: flex;
  flex-direction: column;
  padding: ${rem(16)};
  height: 100vh;
`


const BasketHeader = styled.h3`
  font-size: ${rem(16)};
  font-weight: bold;
  margin: ${rem(16)} 0;
`

const BasketList = styled.div`
  display: flex;
  flex-direction: column;
  border-bottom: 0.5px solid #eeeeee;
  padding: ${rem(16)} 0;
  overflow-y: scroll;
  height: 100%;
  padding-bottom: 80px;
`

const BasketListBody = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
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
`

const BasketMenu = ({ toggleBasket, controls, basket }) => {
  const [showReminder, setShowReminder] = useState(true)

  return (
    <SideBarPortal>
      <BasketSideBar controls={controls}>
        <MenuStyle>
          <BackBtnLink onClick={() => toggleBasket()} text={"Back to Shopping List"} />
          <RemindToLogin
            show={showReminder}
            onClick={() => setShowReminder(false)}
          />
          <BasketHeader>Your Basket</BasketHeader>
          <Subtotal />

          <BasketList>
            {basket.basket.map((item, index) => {
              return (
                <BasketListBody key={index}>
                  <CheckoutItems item={item} key={index} />
                </BasketListBody>
              )
            })}
          </BasketList>

          <CheckoutBtnLayer>
            <CheckoutLink to="/checkout" onClick={() => toggleBasket()}>
              <PrimaryBtn text={"Add to Checkout"} />
            </CheckoutLink>
          </CheckoutBtnLayer>
        </MenuStyle>
      </BasketSideBar>
    </SideBarPortal>
  )
}

const mapStateToProps = ({ controls, basket }) => {
  return { controls, basket }
}

export default connect(mapStateToProps, { toggleBasket })(BasketMenu)
