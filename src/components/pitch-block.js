import React from "react"
import styled from "styled-components"
import { device } from "../utils/device-sizes"
import Image from "../components/image"

const PitchTextDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  font-size: 1.33rem;
  margin: 1rem;

  @media ${device("min", "tablet")} and ${device("max", "laptop")} {
    flex-direction: row;
    justify-content: space-evenly;
  }

  @media ${device("min", "laptop")} {
    flex-direction: row;
    font-size: 1.66rem;
    width: 80rem;
    margin: 0 auto 4rem;
  }

`

const PitchText = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  padding-bottom: 1.33rem;
  p {
    margin: 0;
    padding-left: 1.33rem;
  }
  @media ${device("min", "laptop")} {
    justify-content: space-between;

    margin-right: 3rem;
  }
`

const PitchBlock = () => (
  <PitchTextDiv>
    <PitchText>
      <Image
        width={"40px"}
        height={"40px"}
        borderRadius={"100%"}
        imageName={"gatsby-icon.png"}
      />
      <p>100% Guaranteed Fresh</p>
    </PitchText>
    <PitchText>
      <Image
        width={"40px"}
        height={"40px"}
        borderRadius={"100%"}
        imageName={"gatsby-icon.png"}
      />
      <p>Affordable & Accessible</p>
    </PitchText>
    <PitchText>
      <Image
        width={"40px"}
        height={"40px"}
        borderRadius={"100%"}
        imageName={"gatsby-icon.png"}
      />
      <p>Support Local Farmers</p>
    </PitchText>
  </PitchTextDiv>
)

export default PitchBlock
