export class IEditionHourlyForReturn {
  editionReferenceId: string;
  editionName: string;
  values: IEditionHourlyItem[];
}

export class IEditionHourlyItem {
  timeFrame: number;
  averagePrice: number;
}

export enum HourlyTimeFrameEnum {
  Day,
  FiveDays,
}

export class IWatchListChart {
  editionName: string;
  editionReferenceId: string;
  color?: string;
}

export class IWatchListChartResponse {
  result: IWatchListChartItemsResponse[];
}

export class IWatchListChartItemsResponse {
  editions: IWatchListChart[];
}

export const chartHistoryDurationElements = [
  {
    name: 'All',
    value: 'Max',
  },
  {
    name: '1 Day',
    value: 'Day',
  },
  {
    name: '5 Days',
    value: 'FiveDays',
    type: 'ASC',
  },
  {
    name: '1 Month',
    value: 'OneMonth',
  },
  {
    name: '6 Month',
    value: 'SixMonths',
  },
  {
    name: '1 Year',
    value: 'OneYear',
  },
];
export const chartColors = ['#ffc107', '#2196F3', '#4CAF50', '#f54394', '#14bae4'];
