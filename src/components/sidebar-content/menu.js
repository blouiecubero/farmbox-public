import React from "react"
import { MenuClose, BasketBtn } from "../../utils/icons"
import { connect } from "react-redux"
import { Link } from "gatsby"
import styled from "styled-components"
import { toggleSidebar } from "../../state/controls/controls-actions"
import { NavText, NavLink } from "../../utils/text-styles"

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

const MobileSideBarMenu = ({ toggleSidebar }) => {
  return (
    <MenuStyle>
      <CloseBtnContainer>
        <MenuClose onClick={() => toggleSidebar()} />
      </CloseBtnContainer>

      <MobileNavText>
        <MobileNavLink onClick={() => toggleSidebar()} to="/">
          HOME
        </MobileNavLink>
      </MobileNavText>
      <MobileNavText>
        <MobileNavLink onClick={() => toggleSidebar()} to="/about_us">
          ABOUT US
        </MobileNavLink>
      </MobileNavText>
      <MobileNavText>
        <MobileNavLink onClick={() => toggleSidebar()} to="/contact_us">
          CONTACT US
        </MobileNavLink>
      </MobileNavText>
      <MobileNavText>
        <MobileNavLink onClick={() => toggleSidebar()} to="#">
          {" "}
          <BasketBtn />
        </MobileNavLink>
      </MobileNavText>

      <MobileNavText>
        <MobileNavLink onClick={() => toggleSidebar()} to="#">
          LOG IN
        </MobileNavLink>
      </MobileNavText>
      <MobileNavText>
        <MobileNavLink onClick={() => toggleSidebar()} to="#">
          SIGN UP
        </MobileNavLink>
      </MobileNavText>
    </MenuStyle>
  )
}

export default connect(null, { toggleSidebar })(MobileSideBarMenu)
