/**
 * Layout component that queries for data
 * with Gatsby's useStaticQuery component
 *
 * See: https://www.gatsbyjs.org/docs/use-static-query/
 */

import React from 'react';
import PropTypes from 'prop-types';
import { useStaticQuery, graphql } from 'gatsby';

import styled from 'styled-components';
import { device } from '../utils/device-sizes';
import { rem, breakpoints, column, contentWidth, getGap } from '../utils/style-functions';

import Header from './header';

const Body = styled.div`
	display: grid;

	@media ${device('min', 'laptop')} {
		/* margin: 0 ${rem(264)}; */
		grid-template-columns: repeat(${column('desktop')}, 1fr);
		grid-column-gap: ${getGap('desktop')};
	}
`;

const PageContainer = styled.div`grid-column: 1 / span 12;`;

const Layout = ({ children }) => {
	const data = useStaticQuery(graphql`
		query SiteTitleQuery {
			site {
				siteMetadata {
					title
				}
			}
		}
	`);

	return (
		<Body>
			<Header siteTitle={data.site.siteMetadata.title} />
			<PageContainer>
				<main>{children}</main>
				{/* <footer>
          © {new Date().getFullYear()}, Built with
          {` `}
          <a href="https://www.gatsbyjs.org">Gatsby</a>
        </footer> */}
			</PageContainer>
		</Body>
	);
};

Layout.propTypes = {
	children: PropTypes.node.isRequired
};

export default Layout;
