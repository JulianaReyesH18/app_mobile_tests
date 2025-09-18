export type RawDataItem = {
  value: number;
};

export type DataItem = RawDataItem & {
  id: number;
  isFirst: boolean;
  isLast: boolean;
  currentValue: string;
  previousValue: string;
  sufix: string;
  color: string;
  name: string;
};

export type RawDataEntry = {
  name: string;
  color: string;
  data: RawDataItem[];
};

export type DataEntry = {
  name: string;
  color: string;
  data: DataItem[];
};

export type DataType = 'scoring' | 'evolution' | 'ratings';
