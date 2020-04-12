import { Link } from 'gatsby';
import PropTypes from 'prop-types';
import React from 'react';
import { themeColors } from '../utils/theme';
import styled from 'styled-components';
import { MobileMenu, DesktopMenu, device } from '../utils/device-sizes';
import { rem } from '../utils/style-functions';
import { MdMenu, MdShoppingBasket } from 'react-icons/md';
import { ArrowDown } from '../utils/icons';
import Image from './image';

const NavBody = styled.div`
	background: ${themeColors.white};
	color: ${themeColors.main};
	padding: ${rem(12)};

	@media ${device('min', 'laptop')} and ${device('max', 'desktop')} {
		color: ${themeColors.text};
		padding: ${rem(12)} 0;
		box-shadow: 0 2px 2px 0 rgba(220, 220, 220, 0.4);
	}
`;

const MenuBtn = styled(MdMenu)`
  display: flex;
  align-items: center;
  font-size: ${rem(24)};
`;

const BasketBtn = styled(MdShoppingBasket)`
  font-size: ${rem(24)};
`;

const NavLink = styled(Link)`
  color: ${themeColors.white};
	text-decoration: none;
	
	@media ${device('min', 'tablet')} and ${device('max', 'desktopL')} {
		color: ${themeColors.text};
	}
`;

const DesktopNavBody = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: center;

	@media ${device('min', 'laptop')} {
		padding: 0 ${rem(54)};
	}

	@media ${device('min', 'laptopL')} {
		padding: 0 ${rem(264)};	
	}
	/* @media ${device('min', 'laptop')} and ${device('max', 'laptopL')} {
		padding: 0 ${rem(30)};
	} */
`;

const LogoH1 = styled.h1`
	font-size: ${rem(24)};
	margin: 0;
	padding-left: ${rem(48)};

	@media ${device('min', 'laptop')} and ${device('max', 'desktop')} {
		padding-left: 0;
	}
`;
const NavText = styled.p`
	font-size: ${rem(16)};
	margin: 0;
	padding-left: ${rem(24)};
	display: flex;
	align-items: center;
	line-height: ${rem(48)};
`;

const TextBlock = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: center;
`;

const MobileBlock = styled.div`
	display: flex;
	align-items: center;
`

const Header = ({ siteTitle }) => (
	<NavBody className="header">
		<MobileMenu>
			<MobileBlock>
				<MenuBtn />
				<Image margin={"auto"} width={`${rem(40)}`} height={`${rem(40)}`} borderRadius={'100%'} imageName={'farmbox-logo-mobile'} />
			</MobileBlock>
			
		</MobileMenu>
		<DesktopMenu>
			<DesktopNavBody>
				<TextBlock>
					{/* <LogoH1>Farm Box</LogoH1> */}
					<Image width={`${rem(148)}`} height={`${rem(40)}`}  imageName={'farmbox-logo-desktop'} />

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
);

Header.propTypes = {
	siteTitle: PropTypes.string
};

export default Header;
