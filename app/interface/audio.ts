export interface DropdownEntity {
  Code: number;
  DescA: string;
}

export interface Employee {
  Code: number;
  Company_Code: number;
  DescA?: string;
}

export interface AudioItem {
  Code: number;
  TDate: string;
  Item_Code: number;
  ProdEntity1_Code: number;
  ProdEntity2_Code: number | null;
  Sec_Code: number;
  ItemSer_Code: number | null;
  Channel_Code: number | null;
  ItemType_Code: number | null;
  EventType_Code: number | null;
  ProdLine_Code: number | null;
  ContentType_Code: number | null;
  ItemName: string;
  Event_Code: number | null;
  Speaker_Code: number | null;
  EventStatus: string | null;
  YouTubeLink: string | null;
  FaceBookLink: string | null;
  InstagramLink: string | null;
  FileName: string | null;
  RecordStatus: string;
  Emp_Code: number | null;
  Company_Code: number;
  Sector: DropdownEntity | null;
  Item_Type: DropdownEntity | null;
  Event_Type: DropdownEntity | null;
  Prod_Line: DropdownEntity | null;
  Event: DropdownEntity | null;
  Speaker: DropdownEntity | null;
  ProdEntity1: DropdownEntity | null;
  ProdEntity2: DropdownEntity | null;
  Item: DropdownEntity | null;
  Content_Type: DropdownEntity | null;
  Employee: Employee | null;
}


export type SortColumn = | "Code" | "ItemName" | "Item" | "Sector" | "ProdEntity1" | "TDate" | "RecordStatus";
export type SortDirection = "asc" | "desc";

export interface AudioColumnSearch {
  audio: string;
  item: string;
  sector: string;
  production: string;
}


export interface AudiosCardProps {
  isViewer: boolean;
  audios?: AudioItem[];
  search: string;
  dateFrom: string;
  dateTo: string;
  activeFilter: "all" | "mine";
  sortBy: SortColumn;
  sortOrder: SortDirection;
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  columnSearch: AudioColumnSearch;
  onSearchChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onColumnSearchChange: ( column: keyof AudioColumnSearch, value: string ) => void;
  onSort: (column: SortColumn) => void;
  onPageChange: (page: number) => void;
  onClear: () => void;
  onAllAudios: () => void;
  onMyAudios: () => void;
  onAddAudio: () => void;
  onView: (audio: AudioItem) => void;
}