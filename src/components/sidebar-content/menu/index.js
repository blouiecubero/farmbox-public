import React from "react"
import { MenuClose, BasketBtn } from "../../../utils/icons"
import { connect } from "react-redux"
import { Link } from "gatsby"
import styled from "styled-components"
import { toggleMenu, toggleBasket } from "../../../state/controls/controls-actions"
import { NavText, NavLink } from "../../../utils/text-styles"
import SideBar from "../../../utils/sidebar"
import SideBarPortal from "../../../utils/portals/sidebar-portal"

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

const MobileSideBar = styled(SideBar)`
  transform: ${({ controls }) =>  controls.openMenu ? "translateX(0)" : "translateX(-100%)"};
`

const MobileSideBarMenu = ({ toggleBasket, toggleMenu, controls }) => {
  return (
    <SideBarPortal>
      <MobileSideBar controls={controls}>
        <MenuStyle>
          <CloseBtnContainer>
            <MenuClose onClick={() => toggleMenu()} />
          </CloseBtnContainer>

          <MobileNavText>
            <MobileNavLink onClick={() => toggleMenu()} to="/">
              HOME
            </MobileNavLink>
          </MobileNavText>
          <MobileNavText>
            <MobileNavLink onClick={() => toggleMenu()} to="/about_us">
              ABOUT US
            </MobileNavLink>
          </MobileNavText>
          <MobileNavText>
            <MobileNavLink onClick={() => toggleMenu()} to="/contact_us">
              CONTACT US
            </MobileNavLink>
          </MobileNavText>
          <MobileNavText>
            <MobileNavLink onClick={() => toggleMenu()} to="#">
              {" "}
              <BasketBtn onClick={()=> toggleBasket()} />
            </MobileNavLink>
          </MobileNavText>

          <MobileNavText>
            <MobileNavLink onClick={() => toggleMenu()} to="#">
              LOG IN
            </MobileNavLink>
          </MobileNavText>
          <MobileNavText>
            <MobileNavLink onClick={() => toggleMenu()} to="#">
              SIGN UP
            </MobileNavLink>
          </MobileNavText>
        </MenuStyle>
      </MobileSideBar>
    </SideBarPortal>
  )
}

const mapStateToProps = ({ controls }) => {
  return { controls }
}

export default connect(mapStateToProps, { toggleMenu, toggleBasket })(MobileSideBarMenu)
