import {injectable} from 'inversify';
import {USER_SERVICE_URL} from '@app/common/constants/apiConstants';
import {DataFailed, DataState} from '@app/common/resources/DataState';
import {HttpRequestHandler} from '@app/common/services/HttpRequestHandler';
import {
  ApiBriefResponse,
  GetBriefRequestParams,
  SaveBriefProgressRequest,
  SaveBriefProgressResponse,
  GetBriefProgressRequestParams,
  BriefProgressResponse,
  BriefFieldValue,
  GetBriefAddressSuggestionsRequestParams,
  GetBriefAddressSuggestionsResponse,
  GetBriefCountriesSuggestionsRequestParams,
  GetBriefCountriesSuggestionsResponse,
} from '../models/apiBrief';
import BriefDataSource from '../../domain/data_sources/briefDataSource';
import FormDataUtil from '../../../../common/utils/FormDataUtil';
import {Platform} from 'react-native';
import FetchUtils from '@app/common/utils/FetchUtils.ts';

const briefHttpHandler = new HttpRequestHandler(USER_SERVICE_URL);

@injectable()
class ApiBriefDataSourceImpl implements BriefDataSource {
  async getBrief(
    params: GetBriefRequestParams,
  ): Promise<DataState<ApiBriefResponse>> {
    try {
      return await briefHttpHandler.get<ApiBriefResponse>(
        `/accounts/account-management/${params.accountUuid}/brief`,
        params.accessToken,
      );
    } catch (error) {
      console.error('Error fetching brief:', error);
      return new DataFailed('Failed to fetch brief data');
    }
  }

  async saveBriefProgress(
    params: SaveBriefProgressRequest,
  ): Promise<DataState<SaveBriefProgressResponse>> {
    try {
      const formData = this.buildProgressFormData(params.fields);

      return await briefHttpHandler.post<SaveBriefProgressResponse>(
        formData,
        `/accounts/account-management/${params.accountUuid}/brief/${params.sectionId}/form/${params.formId}`,
        params.accessToken,
        {
          'Content-Type': 'multipart/form-data',
        },
      );
    } catch (error) {
      console.error('Error saving brief progress:', error);
      return new DataFailed('Failed to save brief progress');
    }
  }

  async getBriefProgress(
    params: GetBriefProgressRequestParams,
  ): Promise<DataState<BriefProgressResponse>> {
    try {
      return await briefHttpHandler.get<BriefProgressResponse>(
        `/accounts/account-management/${params.accountUuid}/brief/progress?type=${params.type}`,
        params.accessToken,
      );
    } catch (error) {
      console.error('Error fetching brief progress:', error);
      return new DataFailed('Failed to fetch brief progress');
    }
  }

  private buildProgressFormData(fields: Array<BriefFieldValue>) {
    const formData = new FormData();

    fields.forEach(field => {
      const isEmptyArray =
        Array.isArray(field.value) && field.value.length === 0;

      if (isEmptyArray) {
        return;
      }

      Array.isArray(field.value) &&
        field.value.forEach(fieldValue => {
          const isFile =
            typeof fieldValue === 'object' && 'extension' in fieldValue;

          if (isFile) {
            const mimeType = FormDataUtil.getMimeType(fieldValue.extension);

            let uri = 'url' in fieldValue ? fieldValue.url : fieldValue.path;

            const isAndroid = Platform.OS === 'android';

            if (fieldValue.extension === 'pdf') {
              if (isAndroid) {
                uri = uri.startsWith('content://') ? uri : `content://${uri}`;
              } else {
                uri = uri.startsWith('file:///') ? uri : `file:///${uri}`;
              }
            } else {
              const uriPattern = /^(file:\/\/\/|content:\/\/)/;
              if (!uriPattern.test(uri)) {
                uri = `file:///${uri}`;
              }
            }

            formData.append(fieldValue.name, {
              uri,
              type: mimeType,
              name: fieldValue.name,
            });
          }
        });
    });

    formData.append('fields', JSON.stringify(fields));

    return formData;
  }

  async getBriefAddressSuggestions(
    params: GetBriefAddressSuggestionsRequestParams,
  ): Promise<DataState<GetBriefAddressSuggestionsResponse>> {
    const {country, language, input} = params;

    const queryParams = FetchUtils.buildQueryParams({
      country,
      language,
      input,
    });

    try {
      return await briefHttpHandler.get<GetBriefAddressSuggestionsResponse>(
        `/accounts/account-management/brief/google-autocomplete?${queryParams}`,
        params.accessToken,
      );
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      return new DataFailed('Failed to fetch suggestions');
    }
  }

  async getBriefCountriesSuggestions(
    params: GetBriefCountriesSuggestionsRequestParams,
  ): Promise<DataState<GetBriefCountriesSuggestionsResponse[]>> {
    try {
      return await briefHttpHandler.get<GetBriefCountriesSuggestionsResponse[]>(
        `/countries?input=${params.input}&language=${params.language}`,
        params.accessToken,
      );
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      return new DataFailed('Failed to fetch suggestions');
    }
  }
}

export default ApiBriefDataSourceImpl;
