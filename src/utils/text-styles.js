import styled from "styled-components"
import {device } from "./device-sizes"

export const CustH3 = styled.h3`
  font-size: 1.66rem;
  margin-bottom: 0.5rem;
  font-weight: 800;
  @media ${device("min", "laptop")} {
    font-size: 2rem;
  }
`
export const CustH4 = styled.h4`
  font-size: 1.33rem;
  margin-bottom: 0.5rem;
  font-weight: 800;

  @media ${device("min", "laptop")} {
    font-size: 1.16rem;
  }
`

export const CustLabel = styled.label`
  font-size: 1.16rem;
  font-weight: 300;

  @media ${device("min", "laptop")} {
    font-size: 1.33rem;
  }
`
