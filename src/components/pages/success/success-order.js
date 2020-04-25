import React from "react"
import styled from "styled-components"
import { rem } from "../../../utils/style-functions"
import { StyledText,Span } from "../../../utils/text-styles"
import { SuccessCheck } from "../../../utils/icons"

const SaySuccess = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  background: #f2fff2;
  border: 1px solid #72c472;
  box-sizing: border-box;
  border-radius: 4px;
  padding: ${rem(24)} ${rem(16)} ${rem(16)};
  text-align: center;
`

const SuccessCheckContainer = styled.div`
  position: absolute;
  top: -15px;
  left: 50%;
  display: flex;
  height: 32px;
  width: 32px;
  border-radius: 100%;
  background: #72c472;
`

const SuccessLeadText = styled(StyledText)`
  color: #00a642;
  font-weight: 800;
  line-height: ${rem(24)};
  padding-left: 0;
  padding-bottom: ${rem(8)};
`

const SuccessOrder = ({orderNumber}) => (
  <SaySuccess>
    <SuccessCheckContainer>
      <SuccessCheck />
    </SuccessCheckContainer>
    <SuccessLeadText>{`Your order ${orderNumber} is confirmed.`}</SuccessLeadText>
    <Span>
      Thank you for trusting us! We will send you an email confirmation of your
      order.
    </Span>
  </SaySuccess>
)

export default SuccessOrder