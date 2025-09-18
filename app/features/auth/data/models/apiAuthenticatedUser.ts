import {AuthenticatedUserEntity} from '../../domain/entities/authenticatedUser';

export interface ApiAuthenticatedUser {
  refresh: string;
  access: string;
}

// Converts JSON strings to/from your types
export class Convert {
  public static toAPIUserModel(json: string): ApiAuthenticatedUser {
    return JSON.parse(json);
  }

  public static aPIUserModelToJson(value: ApiAuthenticatedUser): string {
    return JSON.stringify(value);
  }

  public static toEntity(value: ApiAuthenticatedUser): AuthenticatedUserEntity {
    return {
      refresh: value.refresh,
      access: value.access,
    };
  }
}
