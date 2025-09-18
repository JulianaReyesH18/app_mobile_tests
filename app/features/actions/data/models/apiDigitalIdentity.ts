import {DigitalIdentityEntity} from '@app/features/digitalIdentity/domain/entities/digitalIdentityEntity';

export interface APIDigitalIdentity {
  business_info: ApiBusinessInfo;
  communication: ApiCommunication;
  target_audience: ApiTargetAudience;
}

export interface ApiBusinessInfo {
  email: string;
  website: string;
  facebook: string;
  instagram: string;
  phone: string;
  address: string;
  working_hours: string;
  category: string;
  products_or_services: string;
  objectives: string[];
  business_context: string;
  important_considerations: string;
}

export interface ApiCommunication {
  branding_files: string[];
  tone: string[];
  typography: string;
  colors: string[];
  contents: string[];
  call_to_action: string;
  languages: string[];
  comment_response: ApiCommentResponse;
  favorite_emojis: string[];
}

export interface ApiCommentResponse {
  positives: ApiNegatives;
  neutrals: ApiNegatives;
  negatives: ApiNegatives;
}

export interface ApiNegatives {
  automatic_response: boolean;
  value: string;
}

export interface ApiTargetAudience {
  influence_area: string;
  age_ranges: string[];
  genders: string[];
  marital_statuses: string[];
  educational_levels: string[];
  income_levels: string[];
  occupations: string[];
  interests_behaviors: string[];
  sector_industry: string;
  customer_journey_cycle: string[];
  communication_channels: string[];
  geographical_behaviors: string[];
  devices: string[];
  technological_knowledge: string[];
}

// Converts JSON strings to/from your types
export class Convert {
  public static toAPIDigitalIdentity(json: string): APIDigitalIdentity {
    return JSON.parse(json);
  }

  public static aPIDigitalIdentityToJson(value: APIDigitalIdentity): string {
    return JSON.stringify(value);
  }

  public static toEntity(value: APIDigitalIdentity): DigitalIdentityEntity {
    return {
      businessInfo: {
        email: value.business_info.email,
        website: value.business_info.website,
        facebook: value.business_info.facebook,
        instagram: value.business_info.instagram,
        phone: value.business_info.phone,
        address: value.business_info.address,
        workingHours: value.business_info.working_hours,
        category: value.business_info.category,
        productsOrServices: value.business_info.products_or_services,
        objectives: value.business_info.objectives,
        businessContext: value.business_info.business_context,
        importantConsiderations: value.business_info.important_considerations,
      },
      communication: {
        brandingFiles: value.communication.branding_files,
        tone: value.communication.tone,
        typography: value.communication.typography,
        colors: value.communication.colors,
        contents: value.communication.contents,
        callToAction: value.communication.call_to_action,
        languages: value.communication.languages,
        commentResponse:
          value.communication.comment_response !== null
            ? {
                positives: {
                  automaticResponse:
                    value.communication.comment_response.positives
                      .automatic_response,
                  value: value.communication.comment_response.positives.value,
                },
                neutrals: {
                  automaticResponse:
                    value.communication.comment_response.neutrals
                      .automatic_response,
                  value: value.communication.comment_response.neutrals.value,
                },
                negatives: {
                  automaticResponse:
                    value.communication.comment_response.negatives
                      .automatic_response,
                  value: value.communication.comment_response.negatives.value,
                },
              }
            : null,
        favoriteEmojis: value.communication.favorite_emojis,
      },
      targetAudience: {
        influenceArea: value.target_audience.influence_area,
        ageRanges: value.target_audience.age_ranges,
        genders: value.target_audience.genders,
        maritalStatuses: value.target_audience.marital_statuses,
        educationalLevels: value.target_audience.educational_levels,
        incomeLevels: value.target_audience.income_levels,
        occupations: value.target_audience.occupations,
        interestsBehaviors: value.target_audience.interests_behaviors,
        sectorIndustry: value.target_audience.sector_industry,
        customerJourneyCycle: value.target_audience.customer_journey_cycle,
        communicationChannels: value.target_audience.communication_channels,
        geographicalBehaviors: value.target_audience.geographical_behaviors,
        devices: value.target_audience.devices,
        technologicalKnowledge: value.target_audience.technological_knowledge,
      },
    };
  }
}
