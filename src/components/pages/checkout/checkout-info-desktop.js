import React from "react"
import styled from "styled-components"
import { rem } from "../../../utils/style-functions"
import { PrimaryBtn } from "../../../utils/buttons"
import { DeliveryAddress, Subtotal } from "../../../components/shared"
import { BoldLabel, Label } from "../../../utils/text-styles"
import { DesktopMenu } from "../../../utils/device-sizes"

const SubInfo = styled.div`
  margin: ${rem(16)} 0;
  display: ${({ show }) => (show ? "block" : "none")};
`

const CheckoutInfoDesktopContainer = styled.div`
  background: #fafafa;
  padding: ${rem(24)};
  margin-top: 18rem;
`

const PaymentMethodInfo = styled.div`
  padding: ${rem(16)};
  border: 1px solid #eeeeee;
  box-sizing: border-box;
  border-radius: 4px;
  background: white;
`

const CheckoutInfoDesktop = ({
  page,
  shippingFee,
  onDeliveryClick = () => {},
  onClickProceed = () => {},
}) => {
  return (
    <DesktopMenu>
      <CheckoutInfoDesktopContainer>
        <SubInfo show={page >= 2}>
          <BoldLabel>DELIVERY ADDRESS</BoldLabel>
          <DeliveryAddress showEdit={page <= 2} onClick={onDeliveryClick} />
        </SubInfo>

        <SubInfo show={page === 3}>
          <BoldLabel>PAYMENT METHOD</BoldLabel>
          <PaymentMethodInfo>
            <Label style={{ fontSize: `${rem(14)}` }}>
              Bank Transfer
            </Label>
          </PaymentMethodInfo>
        </SubInfo>

        <SubInfo show={page >= 1}>
          <BoldLabel>PAYMENT BREAKDOWN</BoldLabel>
          <Subtotal shippingFee={shippingFee} />
        </SubInfo>

        <PrimaryBtn
          onClick={() => onClickProceed()}
          text="Proceed to Next Step"
        />
      </CheckoutInfoDesktopContainer>
    </DesktopMenu>
  )
}

export default CheckoutInfoDesktop
