import React, { useState } from "react"
import { connect, useSelector } from "react-redux"
import styled from "styled-components"
import { toggleOrderTracker } from "../../../state/controls/controls-actions"
import { H3, H4, PriceTag } from '../../../utils/text-styles'
import { rem } from '../../../utils/style-functions'
import { device } from '../../../utils/device-sizes'
import SideBar from "../../../utils/sidebar"
import SideBarPortal from "../../../utils/portals/sidebar-portal"
import { PrimaryBtn, SecondaryBtn, BackBtnLink, PlusMinusBtn } from "../../../utils/buttons"

const MenuStyle = styled.div`
  display: flex;
  flex-direction: column;
`

const ImageContainer = styled.div`
  width: ${({options}) => options ? `${rem(96)}` : '100%'};
  height: ${({options}) => options ? `${rem(64)}` : '25%'};
  border-radius: ${({options}) => options ? `${rem(4)}` : '0'};
  border: ${({options}) => options ? `${rem(1)} solid #DDD` : 'none'};
  margin-bottom: ${({options}) => options ? `${rem(8)}` : '0'};
  cursor: ${({options}) => options ? 'pointer' : 'auto'};

  @media ${device("min", "tablet")} {
    width: ${({options}) => options ? `${rem(128)}` : '100%'};
    height: ${({options}) => options ? `${rem(90)}` : '25%'};
  }
`

const Hr = styled.hr`
  width: 100%; 
  height: ${rem(1.5)};
  margin: 16px auto; 
  background-color: #EEEEEE;
`

const SelectContainer = styled.form`
  display: flex;
  justify-content: space-between;
  margin-bottom: ${rem(24)};
`

const RadioInput = styled.input`
  position: absolute;
  height: 1px;
  width: 1px;
  overflow: hidden;
  opacity: 0;

  &:checked + label .option {
    border: ${rem(1.5)} solid #8DC63F;
  }
`

const PiecesLabel = styled.label`
  text-align: center;
  font-size: 12px;
  line-height: 18px;

  @media ${device("min", "tablet")} and ${device("max", "desktop")} {
		font-size: 14px;
    line-height: 20px;
	}
`

const CheckoutItemCounter = styled.div`
  display: flex;
  justify-content: space-between;
  width: 50%;
  padding-bottom: ${rem(8)}
`

const CheckoutItemNumberContainer = styled.div`
  background: #ffffff;
  border: 1px solid #dddddd;
  box-sizing: border-box;
  border-radius: 4px;
  width: 50%;
  display: flex;
  margin: 0 ${rem(8)};
  font-size: ${rem(14)};
`

const CheckoutItemNumber = styled.p`
  display: flex;
  margin: auto;
`

const CheckoutBtnsWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`

const OrderTrackerSideBar = styled(SideBar)`
  transform: ${({ controls }) =>  controls.openOrderTracker ? "translateX(0)" : "translateX(-100%)"};
  z-index: 1000;
  overflow: scroll;

  @media ${device("min", "laptop")} {
    width: ${rem(480)}
  }
`

const OrderTrackerMenu = ({ toggleOrderTracker, controls }) => {
  // ! selected product data from reducer
  const selectedProduct = useSelector(state => state.selectedProduct);
  const { ProductName, ImageUrl, Price } = selectedProduct;

  // ! component state
  const [isFirstOptionChecked, setFirstOptionChecked] = useState(false);
  const [isSecondOptionChecked, setSecondOptionChecked] = useState(false);
  const [isThirdOptionChecked, setThirdOptionChecked] = useState(false);
  const [orderCount, setOrderCount] = useState(1);

  const pieceOptions = [
    {
      id: 'per-piece',
      value: 'Per piece (PHP 20)',
      onClick: () => checkOption(1)
    },
    {
      id: 'eight-pieces',
      value: '8 pcs. (PHP350)',
      onClick: () => checkOption(2)
    },
    {
      id: 'sixteen-pieces',
      value: '16 pcs. (PHP650)',
      onClick: () => checkOption(3)
    }
  ]

  const checkOption = (option) => {
    if (option === 1) {
      setFirstOptionChecked(true)
      setSecondOptionChecked(false)
      setThirdOptionChecked(false)
    } else if (option === 2) {
      setSecondOptionChecked(true)
      setFirstOptionChecked(false)
      setThirdOptionChecked(false)
    } else {
      setThirdOptionChecked(true)
      setFirstOptionChecked(false)
      setSecondOptionChecked(false)
    }
  }

  const decreaseOrder = () => {
    if (orderCount === 1) {
      setOrderCount(1)
    } else {
      setOrderCount(orderCount - 1);
    }
  }

  return (
    <div>
    <SideBarPortal>
      <OrderTrackerSideBar controls={controls}>
        <MenuStyle>
        <BackBtnLink
            onClick={() => toggleOrderTracker()}
            text={"Back to Shopping List"}
            style={{position: 'absolute', top: '10px', left: '15px', fontSize: '14px'}}
          />
          <ImageContainer>
            <img src={ImageUrl} style={{ objectFit: 'cover', width: '100%', height: '100%'}} />
          </ImageContainer>
          <div style={{margin: `0 ${rem(24)}`}}>
            <H3>{ProductName}</H3>
            <PriceTag>
              PHP{Price}
            </PriceTag>
            <Hr />
            <H4>Customize your order</H4>
            <SelectContainer>
              {pieceOptions.map((option, index) => (
                    <React.Fragment key={index}>
                      <RadioInput 
                        type="radio" 
                        name="pieces-group" 
                        id={option.id} 
                        value={option.value}
                        onClick={option.onClick} 
                      />
                      <PiecesLabel htmlFor={option.id} >
                        <ImageContainer className="option" options>
                          <img src="https://via.placeholder.com/128x80" style={{ objectFit: 'cover', width: '100%', height: '100%'}} />
                        </ImageContainer>
                        {option.value}
                      </PiecesLabel>
                    </React.Fragment>
                  )
                )
              }
            </SelectContainer>
            <H4 style={{marginBottom: `${rem(16)}`}}>Order Quantity {isFirstOptionChecked ? '(Per Piece)' : isSecondOptionChecked || isThirdOptionChecked ? '(Per Box)' : ''}</H4>

            <CheckoutItemCounter>
              <PlusMinusBtn onClick={() => decreaseOrder()}>-</PlusMinusBtn>
              <CheckoutItemNumberContainer>
                <CheckoutItemNumber>{orderCount}</CheckoutItemNumber>
              </CheckoutItemNumberContainer>
              <PlusMinusBtn onClick={() => setOrderCount(orderCount + 1)}>+</PlusMinusBtn>
            </CheckoutItemCounter>

            <Hr />

            <H4>Item Description</H4>
            <p style={{fontSize: '14px', lineHeight: '20px'}}>Net weight / piece: Approx. 50g</p>
            <CheckoutBtnsWrapper>
              <SecondaryBtn text="CHECKOUT" style={{ width: '50%'}} />
              <PrimaryBtn text="ADD TO BASKET" style={{ width: '50%', marginLeft: '16px'}}/>
            </CheckoutBtnsWrapper>
          </div>
        </MenuStyle>
      </OrderTrackerSideBar>
    </SideBarPortal>
    </div>
  )
}

const mapStateToProps = ({ controls }) => {
    return { controls }
}

export default connect(mapStateToProps, { toggleOrderTracker })(OrderTrackerMenu)
