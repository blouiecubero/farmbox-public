import { createContext } from 'react';
import PRODUCT_DATA from '../data/sample-data';

const ProductContext = createContext(PRODUCT_DATA);

export default ProductContext;
