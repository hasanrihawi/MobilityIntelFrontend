export class ISearchCriteria {
  take: string;
  skip: string;
  brandName: string;
  referenceId: string;
  categoryName: string;
  productName: string;
  editionName: string;
  userName: string;
  email: string;
  businessName: string;
  externalReferenceId: string;
  minPrice: string;
  maxPrice: string;
  attributeCriteria: IAttributeCriteria[];
}

export class IAttributeCriteria {
  AttributeKey: string;
  AttributeValues: string[];
}
