export interface PlatformDescriptions {
  youtube: string;
  tiktok: string;
  instagram: string;
  facebook: string;
  pinterest: string;
}

export interface PlatformComments {
  pinnedComment: string;
  viralComments: [string, string];
}

export interface EngagementComments {
  youtube: PlatformComments;
  tiktok: PlatformComments;
  instagram: PlatformComments;
  facebook: PlatformComments;
  pinterest: PlatformComments;
}

export interface AgeGroupContent {
  ageGroup: string;
  title: string;
  script: [string, string];
  imagePrompts: [string, string];
  soundFx: [string, string];
  platformDescriptions: PlatformDescriptions;
  hashtags: string[];
  keywords: string[];
  engagementComments: EngagementComments;
  images?: [string, string];
}