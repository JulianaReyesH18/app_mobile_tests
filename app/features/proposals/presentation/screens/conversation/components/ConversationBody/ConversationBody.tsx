import React, {useRef} from 'react';
import {FlatList, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import tw from 'styles';
import {debounce} from 'lodash';

import {ProposalEntity} from '@app/features/proposals/domain/entities/Proposal';
import {ProposalActionEntity} from '@app/features/actions/domain/entities/Action';
import {StackNavigation} from '@app/common/navigation/types';
import ScreenRouteConstants from '@app/common/constants/screenRouteConstants';

import ActionItem from '@app/common/components/ActionItem/ActionItem';
import {useProposalsStore} from '../../../../stores/proposalStore';
import DateDivider from '../DateDivider';
import MessageItem from './MessageItem';
import {FilterType} from '@app/features/actions/presentation/stores/actionsStore';

interface ConversationBodyProps {
  limit?: number;
  done?: number;
}

const ConversationBody = ({limit, done}: ConversationBodyProps) => {
  const [enableScroll, setEnableScroll] = React.useState(true);
  const {feedbackConversation, currentProposal} = useProposalsStore();
  const {navigate} = useNavigation<StackNavigation>();
  const scrollRef = useRef<FlatList>(null);

  const handleLastActionPress = () => {
    if (currentProposal) {
      navigate(ScreenRouteConstants.ActionsDetailScreen, {
        proposalUuid: currentProposal.uuid,
      });
    }
  };

  const handleContentSizeChange = () => {
    if (scrollRef.current) {
      const scroll = debounce(
        () => scrollRef?.current?.scrollToEnd({animated: true}),
        500,
      );

      scroll();
    }
  };

  return (
    <View style={tw`flex-1 items-center w-full px-4`}>
      <FlatList
        ref={scrollRef}
        scrollEnabled={enableScroll}
        data={feedbackConversation?.messages}
        ListHeaderComponent={
          <View style={tw`w-full py-4`}>
            {currentProposal && (
              <ActionItem
                action={proposalToAction(currentProposal, limit, done)}
                onPress={handleLastActionPress}
                currentFilter={FilterType.CHANGES}
              />
            )}
          </View>
        }
        renderItem={({item, index}) => {
          const currentMessageDate = new Date(item.created_at);
          const previousMessageDate = new Date(
            feedbackConversation?.messages[index - 1]?.created_at || '',
          );

          if (
            index === 0 ||
            currentMessageDate.getDate() !== previousMessageDate.getDate()
          ) {
            return (
              <View>
                <DateDivider date={item.created_at} />
                <MessageItem
                  message={item}
                  index={index}
                  setEnableScroll={setEnableScroll}
                />
              </View>
            );
          }

          return (
            <View>
              <MessageItem
                message={item}
                index={index}
                setEnableScroll={setEnableScroll}
              />
            </View>
          );
        }}
        keyExtractor={item => item.uuid}
        onContentSizeChange={handleContentSizeChange}
      />
    </View>
  );
};

export default ConversationBody;

const proposalToAction = (
  proposal: ProposalEntity,
  limit?: number,
  done?: number,
): ProposalActionEntity => {
  return {
    ...proposal,
    name: proposal?.name || '',
    due_date: proposal?.due_date || '',
    feedback_limit: limit || 0,
    feedback_done: done || 0,
    is_premium: proposal?.is_premium || false,
    created_at: new Date(proposal.created_at),
  };
};
