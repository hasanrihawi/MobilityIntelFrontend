export class ISearchResponse {
  result: IProduct[];
  totalCount: number;
}
export class IProduct {
  referenceId: string;
  name: string;
  close: number;
  highest: number;
  lowest: number;
  ratio: number;
  currentAverage: number;
  watchlistExist: boolean;
  brandName: string;
  categoryName: string;
  productName: string;
  attributes: IReturnedAttributeCriteria[];
}

export class IReturnedAttributeCriteria {
  attributeName: string;
  attributeValue: string;
}
