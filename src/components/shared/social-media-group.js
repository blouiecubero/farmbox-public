import React from "react"
import styled from "styled-components"
import { Phone, Messenger, Email } from "../../utils/icons"
import { rem } from "../../utils/style-functions"

const Wrapper = styled.div`
  width: 176px;
  margin: auto;
`

const Container = styled.div`
  display: flex;
  justify-content: space-around;
  margin-top: ${rem(12)};
  margin-bottom: ${rem(16)};
`

const IconContainer = styled.div`
  display: flex;
  height: 48px;
  width: 48px;
  background: #eee;
  border-radius: 100%;
`

const SocialMediaGroupingContainer = styled.div`
  display: flex;
`

const SocialMediaGrouping = () => (
    <SocialMediaGroupingContainer>
      <Wrapper>
      <Container>
          <IconContainer>
              <Phone/>
          </IconContainer>
          <IconContainer>
              <Email/>
          </IconContainer>
          <IconContainer>
              <Messenger/>
          </IconContainer>
      </Container>
      </Wrapper>
    </SocialMediaGroupingContainer>
)

export default SocialMediaGrouping