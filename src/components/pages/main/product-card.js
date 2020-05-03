import React from 'react';
import { connect } from "react-redux"
import { toggleOrderTracker } from "../../../state/controls/controls-actions";
import { addToOrderMenu } from "../../../state/selected-product/selected-product-actions";

import styled from 'styled-components';
import { device } from '../../../utils/device-sizes';
import { rem } from '../../../utils/style-functions';
import { H4, Span, PriceTag } from "../../../utils/text-styles";
import { PlusMinusBtn } from '../../../utils/buttons';


const ProductCardContainer = styled.div`
  display: flex;
  flex-direction: column;
  cursor: pointer;

  @media ${device("min", "mobileS")} and ${device("max", "tablet")} {
    margin-right: ${rem(24)};
  }
`;

const ImageContainer = styled.div`
  width: ${({ items }) => (items.length > 1 ? `${rem(288)}` : `${rem(328)}`)};
  height: ${rem(165)};
  margin-top: ${rem(16)};
  border: none;
  border-radius: 4px;
`;

const MiscDetailsContainer = styled.div`
  width: ${({ items }) => (items.length > 1 ? `${rem(288)}` : `${rem(328)}`)};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const MiscDetailsInnerContainer = styled.div`
  display: flex;
  flex-direction: column;
`

const ProductCard = ({ items, item, toggleOrderTracker, addToOrderMenu }) => {
  const { ProductName, ImageUrl, GroupingType, Price, Size, Weight, Unit } = item;

  const addToOrderTracker = (data) => {
    toggleOrderTracker()
    addToOrderMenu(data)
  }

  return (
    <ProductCardContainer onClick={() => addToOrderTracker(item)}>
      <ImageContainer items={items} >
        <img src={ImageUrl} alt={ProductName} style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: `${rem(8)}` }} />
      </ImageContainer>
      <H4 style={{ marginTop: `${rem(8)}` }}>{ProductName}</H4>
      <MiscDetailsContainer items={items}>
        <MiscDetailsInnerContainer>
          <Span>
            {GroupingType.charAt(0).toUpperCase() + GroupingType.slice(1)} of {Size}pcs • {Weight}{Unit}
          </Span>
          <PriceTag style={{marginTop: `${rem(4)}` }}>
            PHP {Price}
          </PriceTag>
        </MiscDetailsInnerContainer>
        <PlusMinusBtn onClick={() => addToOrderTracker(item)}>+</PlusMinusBtn>
      </MiscDetailsContainer>
    </ProductCardContainer>
  );
}

export default connect(null, { toggleOrderTracker, addToOrderMenu })(ProductCard)