import React, { useContext } from 'react';
import styled from 'styled-components';
import Image from './image';

import { device } from '../utils/device-sizes';
import { rem } from '../utils/style-functions';
import { CustH4, CustSpan, PriceTag } from '../utils/text-styles';
import { PlusMinusBtn } from '../utils/buttons';


const ProductCardContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-right: ${rem(24)};
`;

const ImageContainer = styled.div`
  width: ${({ items }) => (items.length > 1 ? `${rem(288)}` : `${rem(328)}`)};
  height: ${rem(165)};
  margin-top: ${rem(16)};
  border: none;
  border-radius: 4px;
`;

const MiscDetailsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const MiscDetailsInnerContainer = styled.div`
  display: flex;
  flex-direction: column;
`

const ProductCard = ({ items, item }) => {
  const { ProductName, ImageUrl, GroupingType, Price, Size, Weight, Unit } = item
  return (
    <ProductCardContainer>
      {/* <Image width={`${rem(288)}`} height={`${rem(165)}`} borderRadius={'4px'} imageName={'gatsby-icon.png'} /> */}
      <ImageContainer items={items} >
        <img src={ImageUrl} style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: `${rem(8)}` }} />
      </ImageContainer>
      <CustH4 style={{ marginTop: `${rem(8)}` }}>{ProductName}</CustH4>
      <MiscDetailsContainer>
        <MiscDetailsInnerContainer>
          <CustSpan>
            {GroupingType.charAt(0).toUpperCase() + GroupingType.slice(1)} of {Size}pcs • {Weight}{Unit}
          </CustSpan>
          <PriceTag style={{marginTop: `${rem(4)}` }}>
            PHP {Price}
          </PriceTag>
        </MiscDetailsInnerContainer>
        <PlusMinusBtn>+</PlusMinusBtn>
      </MiscDetailsContainer>
    </ProductCardContainer>
  );
}

export default ProductCard;