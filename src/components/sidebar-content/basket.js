import React from "react"
import { MenuClose, BasketBtn } from "../../utils/icons"
import { connect } from "react-redux"
import styled from "styled-components"
import { toggleBasket } from "../../state/controls/controls-actions"
import { NavText, NavLink } from "../../utils/text-styles"
import SideBar from "../../utils/sidebar"
import SideBarPortal from "../../utils/portals/sidebar-portal"

const MenuStyle = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1rem;
`

const MobileNavText = styled(NavText)`
  color: black;
`

const MobileNavLink = styled(NavLink)`
  color: black;
`

const CloseBtnContainer = styled.div`
  display: flex;
  justify-content: flex-end;
`


const BasketSideBar = styled(SideBar)`
  transform: ${({ controls }) =>  controls.openBasket ? "translateX(0)" : "translateX(100%)"};
  right: 0;
`

const BasketMenu = ({ toggleBasket, controls }) => {
  return (
    <SideBarPortal>
      <BasketSideBar controls={controls}>
        <MenuStyle>
          <CloseBtnContainer>
            <MenuClose onClick={() => toggleBasket()} />
          </CloseBtnContainer>

          <MobileNavText>
            <MobileNavLink onClick={() => toggleBasket()} to="/">
              BASKET STUFF GOES HERE
            </MobileNavLink>
          </MobileNavText>
         
        </MenuStyle>
      </BasketSideBar>
    </SideBarPortal>
  )
}


const mapStateToProps = ({controls}) => {
    return {controls}
}

export default connect(mapStateToProps, { toggleBasket })(BasketMenu)
