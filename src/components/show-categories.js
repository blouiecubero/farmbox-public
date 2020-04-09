import React from 'react';
import styled from 'styled-components';
import items from '../data/sample-data';
import { device } from '../utils/device-sizes';
import { rem, setColumns } from '../utils/style-functions';
import { CustH3, CustH4, CustLabel } from '../utils/text-styles';

const ShowCategoriesDiv = styled.div`
	margin: ${rem(12)};

	@media ${device('min', 'tablet')} and (${device('max', 'laptop')}) {
	}

	@media ${device('min', 'laptop')} {
	}
`;
const ShowCategories = () => (
  <>
    <ShowCategoriesDiv>
      <div>
        <CustH3>Categories</CustH3>
        <CustLabel>Fresh fruits all day, everyday!</CustLabel>
      </div>

      
    </ShowCategoriesDiv>
  </>
);

export default ShowCategories;
