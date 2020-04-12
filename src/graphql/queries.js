/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getProducts = `query GetProducts($id: ID!) {
  getProducts(id: $id) {
    brand
    category
    weight
    price
    productName
    size
    uniqueItemName
    unit
  }
}
`;
export const listProductss = `query ListProductss(
  $filter: ModelProductsFilterInput
  $limit: Int
  $nextToken: String
) {
  listProductss(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      brand
      category
      weight
      price
      productName
      size
      uniqueItemName
      unit
    }
    nextToken
  }
}
`;
