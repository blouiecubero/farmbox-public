import React from "react"
import PropTypes from "prop-types"
import { useStaticQuery, graphql } from "gatsby"
import { connect } from "react-redux"
import MobileSideBarMenu from "./sidebar-content/menu"
import BasketMenu from "./sidebar-content/basket"
import _ from "lodash"
import { MobileMenu, DesktopMenu, device } from '../utils/device-sizes';
import { rem, column, getGap } from '../utils/style-functions';

import styled from "styled-components"

import Header from "./header"
import SEO from './seo';
import PitchBlock from './pitch-block';
import ShowCategories from './show-categories';

/**
 * OpacityLayer - This Component darkens the screen when a 
 * sidebar is opened.
 */

const OpacityLayer = styled.div`
  background: black;
  opacity: ${({ show }) => (show ? "0.75" : "0")};
  position: fixed;
  height: 100vh;
  width: ${({ show }) => (show ? "100vw" : "0")};
  z-index: 1;
  transition: opacity 0.3s ease-in-out;
  -webkit-transition: opacity 0.3s ease-in-out;
`;

const Banner = styled.div`
    background: rgba(255, 122, 0, 0.05);
    width: 100%;
    padding: ${rem(24)};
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
    display: grid;
    grid-template-columns: repeat(${column('mobile')}, 1fr);
    grid-column-gap: ${getGap('mobile')};

    margin: 0 ${rem(16)};
    padding: ${rem(12)} 0;

    @media ${device('min', 'laptop')} {
        grid-template-columns: repeat(${column('desktop')}, 1fr);
        grid-column-gap: ${getGap('desktop')};
        margin: 0 ${rem(54)};
    }

    @media ${device('min', 'laptopL')} {
        margin: 0 ${rem(264)};	
    }
`;

const Layout = ({ data, somethingIsOpen }) => {
  const siteData = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `);

  return (
    <>
      <MobileSideBarMenu />
      <BasketMenu />
      <OpacityLayer show={somethingIsOpen} />
      <div>
        <Header siteTitle={siteData.site.siteMetadata.title} />

        <div>
          <main>
            <SEO title="Home" />

            <Banner>
                <BannerHeader>Farm-to-table fruits at your doorstep</BannerHeader>
                <MobileMenu>
                    <PitchBlock />
                </MobileMenu>
                <DesktopMenu>
                    <PitchBlock />
                </DesktopMenu>
            </Banner>
            <HomePageBody>
                <ShowCategories products={data.products.listProductss.items}/>
            </HomePageBody>
          </main>
        </div>
      </div>
    </>
  )
}

// Layout.propTypes = {
//   children: PropTypes.node.isRequired,
// }

/**
 * mapStateToProps for Layout: Checks controls props if something is open 
 * to trigger opacity in the screen.
 * 
 * How it works: the controls contains the toggle controls such as openMenu || openBasket.
 * Whenever one of them are open, somethingIsOpen prop sets its value to true. Which triggers
 * the opacity layer to darken itself.
 */

const mapStateToProps = ({ controls }) => {
  let somethingIsOpen = false;

  if (_.includes(Object.values(controls),true)) {
    somethingIsOpen = true;
  }
  return { somethingIsOpen }
}

export default connect(mapStateToProps)(Layout)
