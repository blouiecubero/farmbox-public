import React from "react"
import { connect } from "react-redux"
import { Link } from "gatsby"
import styled from "styled-components"

import { themeColors } from "../utils/theme"
import { MobileMenu, DesktopMenu, device } from "../utils/device-sizes"
import { rem } from "../utils/style-functions"
import { ArrowDown, MenuBtn, BasketBtn } from "../utils/icons"
import Image from "./image"
import SideBarPortal from "../utils/portals/sidebar-portal"
import SideBar from "../utils/sidebar"
import MobileSideBarMenu from "./sidebar-content/menu"
import { toggleSidebar } from "../state/controls/controls-actions"
import { NavText, NavLink} from "../utils/text-styles"


const NavBody = styled.div`
	background: ${themeColors.white};
	color: ${themeColors.main};
	padding: ${rem(12)};

	@media ${device("min", "laptop")} and ${device("max", "desktop")} {
		color: ${themeColors.text};
		padding: ${rem(12)} 0;
		box-shadow: 0 2px 2px 0 rgba(220, 220, 220, 0.4);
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

const Header = ({ toggleSidebar }) => {
  console.log("toggleSidebar", toggleSidebar)
  return (
    <NavBody className="header">
      <MobileMenu>
        <MobileBlock>
          <MenuBtn onClick={() => toggleSidebar()} />
          <SideBarPortal>
            <SideBar>
              <MobileSideBarMenu />
            </SideBar>
          </SideBarPortal>

          <Image
            margin={"auto"}
            width={`${rem(40)}`}
            height={`${rem(40)}`}
            borderRadius={"100%"}
            imageName={"farmbox-logo-mobile"}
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

            <NavText>
              <ArrowDown />
            </NavText>
            <NavText>
              <NavLink to="/about_us">ABOUT US</NavLink>
            </NavText>
            <NavText>
              <NavLink to="/contact_us">CONTACT US</NavLink>
            </NavText>
          </TextBlock>
          <TextBlock>
            <BasketBtn />
            <NavText>
              <NavLink to="#">LOG IN</NavLink>
            </NavText>
            <NavText>
              <NavLink to="#">SIGN UP</NavLink>
            </NavText>
          </TextBlock>
        </DesktopNavBody>
      </DesktopMenu>
    </NavBody>
  )
}

export default connect(null, { toggleSidebar })(Header)
