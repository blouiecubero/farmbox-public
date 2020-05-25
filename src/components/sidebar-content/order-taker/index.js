import React, { useState } from "react"
import { connect, useSelector } from "react-redux"
import styled from "styled-components"
import { toggleOrderTracker } from "../../../state/controls/controls-actions"
import { H3, H4, H5, PriceTag, Label } from '../../../utils/text-styles'
import { rem } from '../../../utils/style-functions'
import { device } from '../../../utils/device-sizes'
import { CheckBenefit } from '../../../utils/icons'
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
  margin: auto;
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

const SKUContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex-basis: 30%;

`

const SKUChoices = styled.div`
  display:flex;
  border-radius: 4px;
  border: 1px solid #DDDDDD;
  padding: ${rem(14)} ${rem(8)};
  margin-top: ${rem(16)};
  margin-bottom: ${rem(8)};
  cursor: pointer;
`

const BenefitContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: ${rem(40)};
`

const BenefitBlock = styled.div`
  display: flex;
  margin-bottom: ${rem(8)};
`

const OrderTrackerMenu = ({ toggleOrderTracker, controls }) => {
  // ! selected product data from reducer
  const selectedProduct = useSelector(state => state.selectedProduct);
  console.log('selectedProduct', selectedProduct)
  const { SKU = [{}], Product_Name, Benefits = [] } = selectedProduct;
  const { SKU_Image_Link, SKU_Final_Price, SKU_Name } = SKU[0]

  // ! component state
  const [isFirstOptionChecked, setFirstOptionChecked] = useState(false);
  const [isSecondOptionChecked, setSecondOptionChecked] = useState(false);
  const [isThirdOptionChecked, setThirdOptionChecked] = useState(false);
  const [orderCount, setOrderCount] = useState(1);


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
            <img src={SKU_Image_Link} style={{ objectFit: 'cover', width: '100%', height: '100%'}} />
          </ImageContainer>
          <div style={{margin: `0 ${rem(24)}`}}>
            <H3>{Product_Name}</H3>
            <PriceTag>
              PHP{SKU_Final_Price}
            </PriceTag>
            <Hr />
            <H4>Customize your order</H4>
            <SelectContainer>
              {SKU.map((option, index) => (
                  <SKUContainer key={index}>
                    <SKUChoices >
                      <RadioInput 
                        type="radio" 
                        name="pieces-group" 
                        id={option.SKU_ID} 
                        value={option.SKU_Final_Price}
                        onClick={option.onClick} 
                      />
                      <PiecesLabel htmlFor={option.SKU_ID} >
                        {option.SKU_Name}
                      </PiecesLabel>
                    </SKUChoices>
                    <H5 style={{textAlign: 'center'}}>PHP {option.SKU_Final_Price}</H5>
                    <Label hide={option.Discount_relative_to_Original_PriceSave_X_Tag === 0}  style={{fontSize: `${rem(14)}`, textAlign: 'center'}} highlighted>(Save {option.Discount_relative_to_Original_PriceSave_X_Tag * 100}%)</Label>
                    </SKUContainer>
                  )
                )
              }
              
            </SelectContainer>
            <Label style={{fontSize: `${rem(12)}`, fontStyle: 'italic', marginBottom: `${rem(24)}`}}>Sulit tip: If you order by our box packages, you can get more discounts!</Label>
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
            <BenefitContainer >
            {
              Benefits.map((eachBenefit, index) => (
                  <BenefitBlock key={index}>
                    <CheckBenefit style={{flexBasis: '20%'}} />
                    <Label style={{marginLeft: `${rem(10)}`,fontSize: `${rem(14)}`}}>{eachBenefit}</Label>
                  </BenefitBlock>
              ))
              
            }
            </BenefitContainer>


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
