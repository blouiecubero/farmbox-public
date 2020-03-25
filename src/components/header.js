import { Link } from "gatsby"
import PropTypes from "prop-types"
import React from "react"
import { themeColors } from "../utils/theme"
import styled from "styled-components"
import { MobileMenu, DesktopMenu, device } from "../utils/device-sizes"
import { MdMenu, MdShoppingBasket } from "react-icons/md"
import { FaAngleDown } from "react-icons/fa"

const NavBody = styled.div`
  background: ${themeColors.main};
  margin: 0 auto;
  padding: 1rem;
  color: white;
`

const MenuBtn = styled(MdMenu)`
  display: flex;
  align-items: center;
  font-size: 2rem;
`

const BasketBtn = styled(MdShoppingBasket)`
  font-size: 2rem;
`
const ArrowDown = styled(FaAngleDown)`
  display: block;
  margin-left: 0.5rem;
`

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
`

const DesktopNavBody = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 22rem;

  @media ${device("min", "laptop")} and ${device("max", "laptopL")} {
    padding: 0 10rem;
    
  }
`

const LogoH1 = styled.h1`
  font-size: 2rem;
  margin: 0;
  padding-left: 4rem;

  @media ${device("min", "laptop")} and ${device("max", "laptopL")} {
    padding-left: 0;
  }
`
const NavText = styled.p`
  font-size: 1.33rem;
  margin: 0;
  padding-left: 4rem;
  display: flex;
  align-items: center;
  line-height: 2rem;
`

const TextBlock = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center
`

const Header = ({ siteTitle }) => (
  <NavBody>
    <MobileMenu>
      <MenuBtn />
    </MobileMenu>
    <DesktopMenu>
      <DesktopNavBody>
        <TextBlock>
          <LogoH1>Farm Box</LogoH1>
          <NavText>
            <NavLink>FRUITS</NavLink>
            <ArrowDown />
          </NavText>
          <NavText>
            <NavLink>ABOUT US</NavLink>
          </NavText>
          <NavText>
            <NavLink>CONTACT US</NavLink>
          </NavText>
        </TextBlock>
        <TextBlock>
          <BasketBtn />
          <NavText>
            <NavLink>LOG IN</NavLink>
          </NavText>
          <NavText>
            <NavLink>SIGN UP</NavLink>
          </NavText>
        </TextBlock>
      </DesktopNavBody>
    </DesktopMenu>
  </NavBody>
)

Header.propTypes = {
  siteTitle: PropTypes.string,
}

export default Header
