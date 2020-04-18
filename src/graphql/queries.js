/* eslint-disable */
// this is an auto generated file. This will be overwritten

export const getProducts = `query GetProducts($id: ID!) {
  getProducts(id: $id) {
    Brand
    Category
    Weight
    Price
    ProductName
    GroupingType
    Size
    UniqueItemName
    Unit
    ImageUrl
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
      Brand
      Category
      Weight
      Price
      ProductName
      GroupingType
      Size
      UniqueItemName
      Unit
      ImageUrl
    }
    nextToken
  }
}
`;
