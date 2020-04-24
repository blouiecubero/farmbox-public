import React from "react"
import { MenuClose, BasketBtn } from "../../../utils/icons"
import { connect } from "react-redux"
import styled from "styled-components"
import {
  toggleMenu,
  toggleBasket,
} from "../../../state/controls/controls-actions"
import { StyledText, NavLink } from "../../../utils/text-styles"
import SideBar from "../../../utils/sidebar"
import SideBarPortal from "../../../utils/portals/sidebar-portal"
import { rem } from "../../../utils/style-functions"

const MenuStyle = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1rem;
`

const MobileStyledText = styled(StyledText)`
  color: black;
`

const MobileNavLink = styled(NavLink)`
  color: black;
`

const MobileSideBar = styled(SideBar)`
  transform: ${({ controls }) =>
    controls.openMenu ? "translateX(0)" : "translateX(-100%)"};
  margin-top: ${rem(65)};
`

const CloseBtnContainer = styled.div`
  display: flex;
  justify-content: flex-end;
`

const MobileSideBarMenu = ({ toggleBasket, toggleMenu, controls }) => {
  return (
    <SideBarPortal>
      <MobileSideBar controls={controls}>
        <MenuStyle>
          <CloseBtnContainer>
            <MenuClose onClick={() => toggleMenu()} />
          </CloseBtnContainer>

          <MobileStyledText>
            <MobileNavLink onClick={() => toggleMenu()} to="/">
              HOME
            </MobileNavLink>
          </MobileStyledText>
          <MobileStyledText>
            <MobileNavLink onClick={() => toggleMenu()} to="/about_us">
              ABOUT US
            </MobileNavLink>
          </MobileStyledText>
          <MobileStyledText>
            <MobileNavLink onClick={() => toggleMenu()} to="/contact_us">
              CONTACT US
            </MobileNavLink>
          </MobileStyledText>
          <MobileStyledText>
            <MobileNavLink onClick={() => toggleMenu()} to="#">
              {" "}
              <BasketBtn onClick={() => toggleBasket()} />
            </MobileNavLink>
          </MobileStyledText>

          <MobileStyledText>
            <MobileNavLink onClick={() => toggleMenu()} to="#">
              LOG IN
            </MobileNavLink>
          </MobileStyledText>
          <MobileStyledText>
            <MobileNavLink onClick={() => toggleMenu()} to="#">
              SIGN UP
            </MobileNavLink>
          </MobileStyledText>
        </MenuStyle>
      </MobileSideBar>
    </SideBarPortal>
  )
}

const mapStateToProps = ({ controls }) => {
  return { controls }
}

export default connect(mapStateToProps, { toggleMenu, toggleBasket })(
  MobileSideBarMenu
)
