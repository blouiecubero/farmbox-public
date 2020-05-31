import React from "react"
import styled from "styled-components"
import { rem } from "../../../utils/style-functions"
import { StyledText, Span, H4 } from "../../../utils/text-styles"

const Container = styled.div`
  border: 1px solid #eeeeee;
  margin: ${rem(16)} 0;
  box-sizing: border-box;
  border-radius: 4px;
  background: white;
  display: block;
  padding: ${rem(16)};
`

const ModeOfPaymentBody = styled.div`
  display: flex;
  padding: auto;
  justify-content: space-between;
  border-bottom: ${({mode}) => mode !== "Cash on Delivery (COD)" ? '1px solid #eee' : '0px' };
  padding-bottom: ${({mode}) => mode !== "Cash on Delivery (COD)" ? `${rem(8)}` : '0px' };
`

const CustStyledText = styled(StyledText)`
  font-size: ${rem(14)};
  line-height: ${rem(24)};
  padding-left: 0;
`

const CustSpan = styled(Span)`
  margin-top: ${rem(16)};
  margin-bottom: ${rem(8)};
  display: block;
`

const CustH4 = styled(H4)`
  font-size: ${rem(14)};
  line-height: ${rem(24)};
  margin-bottom: ${rem(8)};
`

const BankTransferDetailsContainer = styled.div`
  background: #fafafa;
  padding: ${rem(16)} ;
`

const BankTransferDetails = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: ${rem(16)};
`

const ModeOfPayment = ({ mode }) => {
  return (
    <Container>
      <ModeOfPaymentBody mode={mode}>
        <CustStyledText>Mode of Payment:</CustStyledText>
        <CustStyledText>{mode}</CustStyledText>
      </ModeOfPaymentBody>

      {mode === "Bank Transfer" ? (
        <>
          <CustSpan>
            Please send your payment to the following accounts:
          </CustSpan>
          <BankTransferDetailsContainer>
              <BankTransferDetails>
                  <CustH4>BPI Savings</CustH4>
                  <Span>Account Name: Avery Si</Span>
                  <Span>Account Number: 1234 5678</Span>
              </BankTransferDetails>
              <BankTransferDetails style={{marginBottom: 0}}>
                  <CustH4>Security Bank</CustH4>
                  <Span>Account Name: Avery Si</Span>
                  <Span>Account Number: 1234 5678</Span>
              </BankTransferDetails>
          </BankTransferDetailsContainer>
        </>
      ) : (
        ""
      )}
    </Container>
  )
}

export default ModeOfPayment
