import React from "react"
import { connect } from "react-redux"
import styled from "styled-components"
import { navigate } from "gatsby"
import { themeColors } from "../utils/theme"
import { MobileMenu, DesktopMenu, device } from "../utils/device-sizes"
import { rem } from "../utils/style-functions"
import { MenuBtn, BasketBtn } from "../utils/icons"
import Image from "./image"
import { toggleMenu, toggleBasket } from "../state/controls/controls-actions"
import { StyledText, NavLink } from "../utils/text-styles"

const NavBody = styled.div`
	background: ${themeColors.white};
  position: fixed;
	color: ${themeColors.main};
  width: 100%;
	padding: ${rem(12)};
  z-index: 999;
  box-shadow: 0 2px 2px 0 rgba(220, 220, 220, 0.4);
	@media ${device("min", "laptop")} and ${device("max", "desktop")} {
		color: ${themeColors.text};
		padding: ${rem(12)} 0;
		
	}
`

const DesktopNavBody = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: center;

	@media ${device("min", "laptop")} {
		padding: 0 ${rem(54)};
	}

	@media ${device("min", "laptopL")} {
		padding: 0 ${rem(264)};	
	}
	/* @media ${device("min", "laptop")} and ${device("max", "laptopL")} {
		padding: 0 ${rem(30)};
	} */
`

const TextBlock = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const MobileBlock = styled.div`
  display: flex;
  align-items: center;
`

const Header = ({ toggleMenu, toggleBasket }) => {
  return (
    <NavBody className="header">
      <MobileMenu>
        <MobileBlock>
          <MenuBtn onClick={() => toggleMenu()} />

            <Image
              margin={"auto"}
              width={`${rem(40)}`}
              height={`${rem(40)}`}
              borderRadius={"100%"}
              imageName={"farmbox-logo-mobile"}
              onClick={()=> navigate("/")}
            />

        </MobileBlock>
      </MobileMenu>
      <DesktopMenu>
        <DesktopNavBody>
          <TextBlock>
            {/* <LogoH1>Farm Box</LogoH1> */}
            <Image
              width={`${rem(148)}`}
              height={`${rem(40)}`}
              imageName={"farmbox-logo-desktop"}
            />
            <StyledText>
              <NavLink to="/about_us">ABOUT US</NavLink>
            </StyledText>
            <StyledText>
              <NavLink to="/contact_us">CONTACT US</NavLink>
            </StyledText>
          </TextBlock>
          <TextBlock>
            <BasketBtn onClick={() => toggleBasket()} />
            <StyledText>
              <NavLink to="#">LOG IN</NavLink>
            </StyledText>
            <StyledText>
              <NavLink to="#">SIGN UP</NavLink>
            </StyledText>
          </TextBlock>
        </DesktopNavBody>
      </DesktopMenu>
    </NavBody>
  )
}

export default connect(null, { toggleMenu, toggleBasket })(Header)
