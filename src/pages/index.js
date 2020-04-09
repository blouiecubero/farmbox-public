import React from 'react';
import { Link } from 'gatsby';

import Layout from '../components/layout';
import SEO from '../components/seo';
import styled from 'styled-components';
import { ArrowDown } from '../utils/icons';
import { MobileMenu, DesktopMenu, device } from '../utils/device-sizes';
import { rem } from '../utils/style-functions';
import PitchBlock from '../components/pitch-block';
import ShowCategories from '../components/show-categories';

const Banner = styled.div`
	background: rgba(255, 122, 0, 0.05);
	width: 100%;
	padding: ${rem(24)};

	${'' /* @media ${device("min", "laptop")} {
    margin: 4.5rem;
  } */};
`;

const MultiDropDown = styled.div`
	background: white;
	height: ${rem(40)};
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: ${rem(36)};
`;

const BannerHeader = styled.h1`
	font-size: ${rem(24)};
	text-align: center;
	color: black;
	font-weight: 800;
	line-height: ${rem(36)};

	@media ${device('min', 'laptop')} {
		font-size: ${rem(56)};
		width: ${rem(678)};
		display: flex;
		margin: ${rem(48)} auto;
		line-height: ${rem(72)};
	}
`;

const HomePageBody = styled.div`
	padding: ${rem(12)};

	@media ${device('min', 'laptop')} {
		/* padding: ${rem(48)} ${rem(352)}; */
	}
`;

const IndexPage = () => (
	<Layout>
		<SEO title="Home" />

		<Banner>
			<BannerHeader>Farm-to-table fruits at your doorstep</BannerHeader>
			<MobileMenu>
				<MultiDropDown>
					<p style={{ margin: `auto ${rem(12)}`, color: '#AAAAAA' }}>Select fruit...</p>
					<ArrowDown style={{ margin: `auto ${rem(12)}` }} />
				</MultiDropDown>
			</MobileMenu>
			<DesktopMenu>
				<PitchBlock />
			</DesktopMenu>
		</Banner>
		<HomePageBody>
			<MobileMenu>
				<PitchBlock />
			</MobileMenu>
			<ShowCategories />
		</HomePageBody>
	</Layout>
);

export default IndexPage;
