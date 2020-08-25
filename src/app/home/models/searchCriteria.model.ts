export class ISearchCriteria {
  take: number;
  skip: number;
  brandName: string[];
  referenceId: string;
  categoryName: string[];
  productName: string;
  editionName: string;
  userName: string;
  email: string;
  businessName: string;
  externalReferenceId: string;
  minPrice: number;
  maxPrice: number;
  attributeCriteria: IAttributeCriteria[];
}

export class IAttributeCriteria {
  attributeKey: string;
  attributeValues: string[];
}
