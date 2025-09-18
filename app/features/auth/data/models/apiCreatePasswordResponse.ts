import {AuthenticatedUserEntity} from '../../domain/entities/authenticatedUser';

export interface ApiCreatePasswordResponse {
  refresh_token: string;
  access_token: string;
}

// Converts JSON strings to/from your types
export class Convert {
  public static toAPIUserModel(json: string): ApiCreatePasswordResponse {
    return JSON.parse(json);
  }

  public static aPIUserModelToJson(value: ApiCreatePasswordResponse): string {
    return JSON.stringify(value);
  }

  public static toEntity(
    value: ApiCreatePasswordResponse,
  ): AuthenticatedUserEntity {
    return {
      refresh: value.refresh_token,
      access: value.access_token,
    };
  }
}
