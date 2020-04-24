
import styled from 'styled-components';
import { device } from './device-sizes';
import { rem } from './style-functions';

export const CheckoutList = styled.div`
  display: flex;
  flex-direction: column;
  border-bottom: 0.5px solid #eeeeee;
  padding: ${rem(16)} 0;
  overflow-y: scroll;
  height: 100%;
  padding-bottom: 80px;
`

export const CheckoutListBody = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`
