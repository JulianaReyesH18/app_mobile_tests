export interface CompetitorsRequestParams {
  accessToken: string;
  universalId: string;
}

export interface AddCompetitorsRequestParams {
  accessToken: string;
  universalId: string;
  competitorUrl: string;
}

export interface RemoveCompetitorsRequestParams {
  accessToken: string;
  universalId: string;
  competitorId: string;
}
