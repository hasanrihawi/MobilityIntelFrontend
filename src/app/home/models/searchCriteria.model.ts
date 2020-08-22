export class ISearchCriteria {
  take: string;
  skip: string;
  BrandName: string;
  ReferenceId: string;
  CategoryName: string;
  ProductName: string;
  EditionName: string;
  UserName: string;
  Email: string;
  BusinessName: string;
  ExternalReferenceId: string;
  MinPrice: string;
  MaxPrice: string;
  AttributeCriteria: IAttributeCriteria[];
}

export class IAttributeCriteria {
  AttributeKey: string;
  AttributeValues: string[];
}
