import React from "react"
import { ArrowLeft } from "../../utils/icons"
import { connect } from "react-redux"
import styled from "styled-components"
import { toggleBasket } from "../../state/controls/controls-actions"
import { NavText, NavLink } from "../../utils/text-styles"
import SideBar from "../../utils/sidebar"
import SideBarPortal from "../../utils/portals/sidebar-portal"
import { rem } from "../../utils/style-functions"
import ProductCard from "../product-card"

const MenuStyle = styled.div`
  display: flex;
  flex-direction: column;
  padding: ${rem(16)};
`
const BackToShoppingLink = styled.div`
  color: #3b7ad9;
  display: flex;
  cursor: pointer;
  align-items: center;
`

const RemindToLogin = styled.div`
  background: #fffaee;
  border: 1px solid #ffe8af;
  font-size: ${rem(14)};
  margin: ${rem(16)} 0;
`
const BasketSideBar = styled(SideBar)`
  transform: ${({ controls }) =>
    controls.openBasket ? "translateX(0)" : "translateX(100%)"};
  right: 0;
`

const BasketHeader = styled.h3`
  font-size: ${rem(16)};
  font-weight: bold;
  margin: ${rem(16)} 0;
`

const Subtotal = styled.div`
  padding: ${rem(16)};
  display: flex;
  flex-direction: column;
  border: 1px solid #eeeeee;
  box-sizing: border-box;
  border-radius: 4px;
`
const SubtotalText = styled.div`
  font-size: ${rem(14)};
  font-weight: normal;
  display: flex;
  justify-content: space-between;
`

const BasketList = styled.div`
  display: flex;
  flex-direction: column;
  border-bottom: 0.5px solid #eeeeee;
  padding: ${rem(16)} 0;
  overflow-y: scroll;
  height: 100vh;
  padding-bottom: 45rem;
`

const BasketListBody = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`

const CheckoutBtnLayer = styled.div`
  position: fixed;
  bottom: 0;
  background: white;
  height: 80px;
  width: 100%;
  padding: ${rem(16)} 0;
`

const CheckoutBtn = styled.div`
    text-align: center;
    border-radius: 4px;
    color: white;
    background: #8DC63F;
    font-size: ${rem(14)};
    height: 100%;
    width: 100%;
`

const BasketMenu = ({ toggleBasket, controls, basket }) => {
  const subtotalPlaceholder = 1050
  console.log('basket', basket)
  return (
    <SideBarPortal>
      <BasketSideBar controls={controls}>
        <MenuStyle>
          <BackToShoppingLink onClick={() => toggleBasket()}>
            <ArrowLeft />
            <NavText>Back to Shopping List</NavText>
          </BackToShoppingLink>
          <RemindToLogin>
            <NavText
              style={{
                lineHeight: `${rem(24)}`,
                padding: `${rem(16)} ${rem(24)} ${rem(4)} ${rem(12)}`,
              }}
            >
              <u>
                <b>Create an account</b>
              </u>{" "}
              with us so we can save your delivery details in the future!
            </NavText>
            <NavText
              style={{ padding: `${rem(4)} ${rem(24)} ${rem(16)} ${rem(12)}` }}
            >
              If you already have an account,{" "}
              <u>
                <b>log in here.</b>
              </u>
            </NavText>
          </RemindToLogin>
          <BasketHeader>Your Basket</BasketHeader>
          <Subtotal>
            <SubtotalText>
              <NavText
                style={{
                  lineHeight: `${rem(24)}`,
                  paddingLeft: "0",
                  paddingBottom: `${rem(8)}`,
                }}
              >
                Subtotal
              </NavText>
              <NavText
                style={{
                  lineHeight: `${rem(24)}`,
                  paddingLeft: "0",
                  paddingBottom: `${rem(8)}`,
                }}
              >
                PHP {subtotalPlaceholder.toString()}
              </NavText>
            </SubtotalText>
            <SubtotalText>
              <NavText
                style={{
                  lineHeight: `${rem(24)}`,
                  paddingLeft: "0",
                  paddingBottom: `${rem(8)}`,
                }}
              >
                Shipping Fee
              </NavText>
              <NavText
                style={{
                  lineHeight: `${rem(24)}`,
                  paddingLeft: "0",
                  paddingBottom: `${rem(8)}`,
                }}
              >
                To be calculated...
              </NavText>
            </SubtotalText>
            <SubtotalText
              style={{
                borderTop: "0.5px solid #EEEEEE",
                paddingTop: `${rem(8)}`,
              }}
            >
              <NavText
                style={{
                  lineHeight: `${rem(24)}`,
                  paddingLeft: "0",
                  fontWeight: "bold",
                }}
              >
                Total Amount
              </NavText>
              <NavText
                style={{
                  lineHeight: `${rem(24)}`,
                  paddingLeft: "0",
                  fontWeight: "bold",
                }}
              >
                PHP {subtotalPlaceholder.toString()}
              </NavText>
            </SubtotalText>
          </Subtotal>

          <BasketList>
            {
                basket.basket.map((item,index) => {

                    console.log('each item', item)
                    return (
                        <BasketListBody>
                            <ProductCard items={item} item={item} key={index} />
                        </BasketListBody>
                    )
                })
            }
          </BasketList>

          <CheckoutBtnLayer>
            <CheckoutBtn>
                <NavText>Add to Checkout</NavText>
            </CheckoutBtn>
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
