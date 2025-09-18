import {
  InputResponseReviewSection,
  ResponseGeneratedIAOptions,
} from '@app/features/inbox/presentation/components';
import React, {useCallback, useState} from 'react';
import {View} from 'react-native';
import useSetCommentPlatform from '@app/features/inbox/presentation/hooks/useSetCommentPlatform';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import useDebouncedValue from '@app/common/hooks/useDebouncedValue';
import {useEventTrack} from '@app/common/hooks/useEventTrack';

const ResponseCommentSection = ({
  ai_response_proposal,
  platform_comment_id,
  client_reply,
}: {
  platform_comment_id: string;
  ai_response_proposal: string[];
  client_reply: string;
}) => {
  const {selectedAccountUuid} = useSelectedAccount();

  const {setCommentPlatform, isPending} = useSetCommentPlatform();
  const [valueInput, setValueInput] = useState('');
  const [valueOptionIA, setValueOptionIA] = useState<{
    index: number;
    text: string;
  }>();
  const {trackEvent} = useEventTrack();

  useDebouncedValue({
    value: valueInput,
    callback: _value => trackEvent('inbox.messageType'),
  });

  const handlePressOption = useCallback(
    (index: number, text: string) => {
      if (valueOptionIA?.index === index) {
        setValueOptionIA(undefined);
        setValueInput('');
        return;
      }
      trackEvent('inbox.suggestionsClick');
      setValueOptionIA({index, text});
      setValueInput(text);
    },
    [valueOptionIA],
  );

  const handlePressInput = useCallback((text: string) => {
    if (text.length === 0) {
      setValueOptionIA(undefined);
    }

    setValueInput(text);
  }, []);

  const handlePressResponse = () => {
    if (client_reply) return;

    trackEvent('inbox.sendClick');
    setCommentPlatform({
      platform_comment_id: platform_comment_id,
      account_id: selectedAccountUuid || '',
      client_reply: valueInput,
      selected_message: valueOptionIA
        ? valueOptionIA.index.toString()
        : undefined,
    });
  };

  return (
    <View>
      {!client_reply && (
        <ResponseGeneratedIAOptions
          ai_response_proposal={ai_response_proposal}
          handlePressOption={handlePressOption}
          valueOptionIA={valueOptionIA}
        />
      )}
      <InputResponseReviewSection
        handlePressInput={handlePressInput}
        valueInput={valueInput}
        handlePressResponse={handlePressResponse}
        client_reply={client_reply}
        isPending={isPending}
      />
    </View>
  );
};

export {ResponseCommentSection};
