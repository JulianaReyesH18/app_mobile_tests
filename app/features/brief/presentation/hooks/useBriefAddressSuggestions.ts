import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {TYPES, container} from '@app/common/inversify.config';
import {
  GetBriefAddressSuggestionsResponse,
  GetBriefCountriesSuggestionsResponse,
} from '@app/features/brief/data/models/apiBrief';
import GetBriefAddressSuggestionsUseCase from '@app/features/brief/use_cases/getBriefAddressSuggestionsUseCase';
import GetBriefCountriesSuggestionsUseCase from '@app/features/brief/use_cases/getBriefCountriesSuggestionsUseCase';

const getBriefAddressSuggestionsUseCase =
  container.get<GetBriefAddressSuggestionsUseCase>(
    TYPES.GetBriefAddressSuggestionsUseCase,
  );

const getBriefCountriesSuggestionsUseCase =
  container.get<GetBriefCountriesSuggestionsUseCase>(
    TYPES.GetBriefCountriesSuggestionsUseCase,
  );

type OptionType = 'address' | 'countries';

interface UseBriefAddressSuggestionsProps {
  input: string;
  language: string;
  optionType: OptionType;
  countryCode?: string;
}

const getQueryKey = (
  input: string,
  optionType: OptionType,
  language?: string,
  countryCode?: string,
) => ['briefAddressSuggestions', optionType, input, language, countryCode];

export default function useBriefAddressSuggestions({
  input,
  optionType,
  language,
  countryCode,
}: UseBriefAddressSuggestionsProps) {
  const getSuggestions = async (): Promise<
    | GetBriefAddressSuggestionsResponse
    | GetBriefCountriesSuggestionsResponse[]
    | null
  > => {
    if (!input) return null;

    if (optionType === 'countries') {
      const response = await getBriefCountriesSuggestionsUseCase.execute({
        input,
        language,
      });
      return response.data ?? null;
    }

    const response = await getBriefAddressSuggestionsUseCase.execute({
      input,
      language,
      country: countryCode,
    });
    return response.data ?? null;
  };

  const {data, ...query} = useQuery({
    queryKey: getQueryKey(input, optionType, language, countryCode),
    queryFn: getSuggestions,
    placeholderData: keepPreviousData,
    enabled: !!input,
  });

  const predictions =
    optionType === 'countries'
      ? (data as GetBriefCountriesSuggestionsResponse[])?.map(p => p.name)
      : (data as GetBriefAddressSuggestionsResponse)?.predictions;

  const rawData =
    optionType === 'countries'
      ? (data as GetBriefCountriesSuggestionsResponse[])
      : undefined;

  return {
    briefAddressSuggestions: predictions,
    rawData,
    ...query,
  };
}

useBriefAddressSuggestions.getQueryKey = getQueryKey;
