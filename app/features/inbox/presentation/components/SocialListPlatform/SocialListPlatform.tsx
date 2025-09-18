import React, {useCallback, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  View,
} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import {format, isThisMonth, isThisWeek, isThisYear} from 'date-fns';
import {enUS, es} from 'date-fns/locale';
import tw from 'styles';

import InboxScreenRouteConstants, {
  InboxStackNavigation,
} from '@app/common/navigation/inbox_stack_navigator/types';
import {
  CommentPlatformEntity,
  CommentPlatformStatusEnum,
} from '@app/features/inbox/domain/entities/CommentPlatform';
import {
  Connect,
  SocialLeftListInformation,
  SocialRightListInformation,
} from '@app/features/inbox/presentation/components';
import useCommentsPlatform from '@app/features/inbox/presentation/hooks/useCommentsPlatform';
import {
  SocialFilterType,
  StatusPlatform,
  useInboxPlatformStore,
} from '@app/features/inbox/presentation/stores/InboxPlatformStore';
import StringUtils from '@app/common/utils/StringUtils';
import EmptyList from '@app/common/components/EmptyList';
import {TEST_IDS} from '@app/common/constants/testIds';

const SocialListPlatform = () => {
  const {t} = useTranslation();
  const {fetchNextPage, isLoading, hasNextPage, refetchComments, refetch} =
    useCommentsPlatform();
  const {
    commentsPlatform,
    currentFilter,
    setCurrentCommentSelected,
    summaryPlatform,
  } = useInboxPlatformStore();
  const {navigate} = useNavigation<InboxStackNavigation>();
  const [isLoadingRefreshLoader, setIsLoadingRefreshLoader] = useState(false);

  const groupedComments = useMemo(() => {
    return commentsPlatform.reduce<Record<string, CommentPlatformEntity[]>>(
      (acc, comment) => {
        const commentDate = new Date(comment.created_at);
        let section = '';
        const currentLocale =
          t('common.locale.locale.key') === 'es' ? es : enUS;

        if (isThisWeek(commentDate)) {
          section = t('inbox.comments.thisWeek');
        } else if (isThisMonth(commentDate)) {
          section = format(commentDate, 'MMMM', {locale: currentLocale});
        } else if (isThisYear(commentDate)) {
          section = format(commentDate, 'MMMM', {locale: currentLocale});
        } else {
          section = format(commentDate, 'yyyy', {locale: currentLocale});
        }

        if (!acc[section]) {
          acc[section] = [];
        }

        acc[section].push(comment);
        return acc;
      },
      {},
    );
  }, [commentsPlatform, t]);

  const showCommentDetail = useCallback(
    (comment: CommentPlatformEntity) => {
      setCurrentCommentSelected(comment);
      navigate(InboxScreenRouteConstants.CommentDetailScreen);
    },
    [navigate, setCurrentCommentSelected],
  );

  const getTouchableOpacityStyle = useCallback(
    (
      isFirst: boolean,
      isLast: boolean,
      length: number,
      status: string,
      index: number,
    ) => {
      const baseStyle = 'flex-row justify-between bg-white p-4';

      let borderStyle = '';
      if (length === 1) {
        borderStyle = 'border rounded-2 border-tagNeutralBorder';
      } else if (isFirst) {
        borderStyle =
          'border-b border-t border-r border-l border-tagNeutralBorder rounded-t-2';
      } else if (isLast) {
        borderStyle =
          'border-b border-r border-l border-tagNeutralBorder rounded-b-2';
      } else {
        borderStyle = 'border-r border-l border-tagNeutralBorder';
      }

      const additionalBorderStyle = isLast && length > 2 ? 'border-t' : '';
      const additionalBorderStyle2 =
        !isFirst && !isLast && index > 1
          ? 'border-t border-tagNeutralBorder'
          : '';
      const statusStyle =
        status === CommentPlatformStatusEnum.UNREAD ? 'bg-commentUnread' : '';

      return `${baseStyle} ${borderStyle} ${additionalBorderStyle} ${statusStyle} ${additionalBorderStyle2}`;
    },
    [],
  );

  const handleFetchNextPage = useCallback(() => {
    if (!isLoading && hasNextPage && currentFilter === SocialFilterType.ALL) {
      fetchNextPage();
    }
  }, [fetchNextPage, isLoading, hasNextPage, currentFilter]);

  const handleRefresh = useCallback(() => {
    setIsLoadingRefreshLoader(true);
    refetch().then(({isLoading: isLoadingFetching}) => {
      if (!isLoadingFetching) {
        setIsLoadingRefreshLoader(false);
      }
    });
  }, [refetchComments]);

  if (
    currentFilter !== 'ALL' &&
    summaryPlatform[currentFilter]?.status === StatusPlatform.DISCONNECTED
  ) {
    return <Connect />;
  }

  return (
    <FlatList
      style={tw`flex-1`}
      contentContainerStyle={{flexGrow: 1}}
      data={Object.keys(groupedComments)}
      keyExtractor={item => item}
      onEndReachedThreshold={0.5}
      onEndReached={handleFetchNextPage}
      refreshControl={
        <RefreshControl
          refreshing={isLoadingRefreshLoader}
          onRefresh={handleRefresh}
        />
      }
      renderItem={({item}) => (
        <View style={tw`px-6`}>
          <Text style={tw`font-geistMedium text-3.5 py-3 text-textSoft`}>
            {StringUtils.capitilizeFirstLetter(item)}
          </Text>
          {groupedComments[item].map((comment, index, arr) => {
            const isFirst = index === 0;
            const isLast = index === arr.length - 1;
            const length = arr.length;

            return (
              <TouchableOpacity
                key={comment.platform_comment_id}
                style={tw`${getTouchableOpacityStyle(
                  isFirst,
                  isLast,
                  length,
                  comment.status,
                  index,
                )}`}
                onPress={() => showCommentDetail(comment)}>
                <SocialLeftListInformation comment={comment} />
                <SocialRightListInformation comment={comment} />
              </TouchableOpacity>
            );
          })}
        </View>
      )}
      ListEmptyComponent={
        <EmptyList
          title={t('inbox.list.emptyTitle')}
          description={t('inbox.list.emptyDescription')}
          testId={TEST_IDS.EMPTY_INBOX_STATE}
        />
      }
      ListFooterComponent={
        isLoading ? (
          <ActivityIndicator style={tw`my-4`} size="small" color="#000" />
        ) : null
      }
    />
  );
};

export {SocialListPlatform};
