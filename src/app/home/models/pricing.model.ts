import { IProduct } from './search.model';

export class IEditionSearchForReturn {
  name: string;
  confidence: string;
  providedName: string;
  matchedEditions: IProduct[];
}
