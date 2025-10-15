export interface MovieDataType {
  id: string;
  type: string;
  primaryTitle: string;
  primaryImage?: {
    url: string;
  };
  startYear: number;
  endYear?: number;
  runtimeSeconds: number;
  directors?: {
    id: string;
    displayName: string;
  }[];
  genres: string[];
  rating?: {
    aggregateRating: number;
    voteCount: number;
  };
  plot: string;
  trailer?: boolean;
  interests?: {
    id: string;
    name: string;
  }[];
  originCountries?: {
    code: string;
    name: string;
  }[];
  stars: {
    id: string;
    displayName: string;
  }[];
  writers: {
    id: string;
    displayName: string;
  }[];
}

export interface MoviesDataType {
  titles?: MovieDataType[];
  totalCount?: number;
  nextPageToken?: string;
}
