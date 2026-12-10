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
  EventStatus: string | null;
  YouTubeLink: string | null;
  FaceBookLink: string | null;
  InstagramLink: string | null;
  SoundCloudLink: string | null;
  FileName: string | null;
  DisplayedName?: string | null;
  RecordStatus: string;
  Emp_Code: number | null;
  Company_Code: number;
  Sector: DropdownEntity | null;
  Item_Type: DropdownEntity | null;
  Event_Type: DropdownEntity | null;
  Prod_Line: DropdownEntity | null;
  Event: DropdownEntity | null;
  Speaker: DropdownEntity | null;

  Speaker_Code: number | null;
  Speaker2_Code?: number | null;
  ProdEntity1: DropdownEntity | null;
  ProdEntity2: DropdownEntity | null;
  Item: DropdownEntity | null;
  Content_Type: DropdownEntity | null;
  Employee: Employee | null;
}

export type SortColumn =
  | "Code"
  | "ItemName"
  | "TDate"
  | "Item"
  | "ItemType"
  | "Sector"
  | "ProdEntity1"
  | "ProdEntity2"
  | "Event" 
  | "EventType"
  | "Speaker"
  | "Sermon" 
  | "Channel" 
  | "ItemSerialization"
  | "ProdLine"
  | "YouTubeLink"
  | "FaceBookLink"
  | "InstagramLink"
  | "SoundCloudLink"
  | "Content1"
  | "DisplayedName"
  | "FileName"
  | "ContentWriter" 
  | "Remarks"
  | "ContentType"
  | "RecordStatus"
  | "Employee";


      // | "Code"
    // | "TDate"
    // | "ItemName"
    // | "DisplayedName"
    // | "FileName"
    // | "RecordStatus"
    // | "EventStatus"
    // | "YouTubeLink"
    // | "FaceBookLink"
    // | "InstagramLink"
    // | "SoundCloudLink"
    // | "ContentWriter"
    // | "Remarks"
    // | "Content1"
    // | "Content2"
    // | "Content3"
    // | "Content4"
    // | "Content5"
    // | "Manual_Speakers"
    // | "Emp_Code"
    // | "Company_Code"
    // | "Item_Code"
    // | "ProdEntity1_Code"
    // | "ProdEntity2_Code"
    // | "Sec_Code"
    // | "ItemType_Code"
    // | "EventType_Code"
    // | "ItemSer_Code"
    // | "Channel_Code"
    // | "Speaker_Code"
    // | "ProdLine_Code"
    // | "ContentType_Code"
    // | "Event_Code"
    // | "Sermon_Code"
    // | "Item"
    // | "ItemType"
    // | "EventType"
    // | "Sector"
    // | "ProdEntity1"
    // | "ProdEntity2"
    // | "Event"
    // | "Speaker"
    // | "Sermon"
    // | "Channel"
    // | "ItemSerialization"
    // | "ProdLine"
    // | "ContentType"
    // | "Employee"


export type SortDirection = "asc" | "desc";


// export interface AudioColumnSearch {
//   audio: string;
//   itemName?: string;
//   item?: string;
//   sector?: string;
//   production1?: string;
//   production2?: string;
//   eventName?: string;
//   speaker?: string;
//   sermon?: string;
//   channel?: string;
//   productSerial?: string;
//   youtubeLink?: string;
//   facebookLink?: string;
//   instagramLink?: string;
//   soundcloudLink?: string;
//   content1?: string;
//   production: string;
// }



export interface AudioColumnSearch {
  productName: string;
  item: string;
  itemType: string;
  sector: string;
  event: string;
  eventType: string;
  speaker: string;
  sermon: string;
  production1: string;
  production2: string;
  productionLine: string;
  contentType: string;
  content1: string;
  channel: string;
  remarks: string;
  itemSerial: string;
  employee: string;
  date: string;
  youtubeLink: string;
  facebookLink: string;
  instagramLink: string;
  soundcloudLink: string;
  contentWriter: string;
}

export interface AudiosCardProps {
  isViewer: boolean;
  isAdmin: boolean;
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
  onColumnSearchChange: (column: keyof AudioColumnSearch, value: string) => void;
  onSort: (column: SortColumn) => void;
  onPageChange: (page: number) => void;
  onClear: () => void;
  onAllAudios: () => void;
  onMyAudios: () => void;
  onAddAudio: () => void;
  onArchiveSelected: (codes: number[]) => Promise<void> | void;
  isArchiving?: boolean;
  onView: (audio: AudioItem) => void;
  isFetching?: boolean;
  isPageLoading?: boolean;

}
