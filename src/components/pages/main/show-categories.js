import React from 'react';
import styled from 'styled-components';
import _ from "lodash"

import ProductCard from './product-card';
import { device } from '../../../utils/device-sizes';
import { rem, setColumns } from "../../../utils/style-functions"
import { H3, Label } from '../../../utils/text-styles';


const TitleBlock = styled.div`
  margin: ${rem(12)} 0;
  grid-column: ${setColumns(1, 4)};
	@media ${device('min', 'tablet')} and (${device('max', 'laptop')}) {
	}

	@media ${device('min', 'laptop')} {
    grid-column: ${setColumns(1, 6)};
	}
`;

const CategoriesBlock = styled.div`
  display: block;
  grid-column: 1 / -1;
  margin-top: ${rem(24)};
`;

const ProductContainer = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  @media ${device('min', 'mobileS')} and ${device('max', 'laptop')} {
    overflow-x: auto;
    flex-wrap: nowrap;

    &::-webkit-scrollbar {
      display: none;
    }
	}

  @media ${device("min", "laptop")} {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    justify-content: space-between;

  }
  @media ${device('min', 'laptopL')} {
    grid-column-gap: ${rem(50)};
  }
`;

const ShowCategories = ({ products }) => {
  const groupedProuct = _.groupBy(products, "Category")

  return (
    <>
      <TitleBlock>
        <div>
          <H3>Categories</H3>
          <Label>Browse through our selection of fresh fruits!</Label>
        </div>
      </TitleBlock>

      {
        Object.keys(groupedProuct).map(category => {
          const items = groupedProuct[category];
          return (
            <CategoriesBlock key={category}>
              <H3>{category}</H3>
              <Label>Our high quality selection of {category.toLowerCase()}</Label>
              <ProductContainer>
                {
                  items.map((item, index) => <ProductCard items={items} item={item} key={index} />)
                }
              </ProductContainer>
            </CategoriesBlock>
          )
        })
      }

    </>
  );
}

export default ShowCategories;
