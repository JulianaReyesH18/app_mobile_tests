import React, {useEffect} from 'react';
import FacebookIcon from '@app/common/components/icons/FacebookIcon';
import GoogleMyBusinessIcon from '@app/common/components/icons/GoogleMyBussinesIcon';
import InstagramColorIcon from '@app/common/components/icons/InstagramColorIcon';
import LoadingIndicator from '@app/common/components/LoadingIndicator';
import {isImageProfile} from '@app/common/utils/IsImageProfile';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';
import {
  CommentPlatformEntity,
  CommentPlatformStatusEnum,
} from '@app/features/inbox/domain/entities/CommentPlatform';
import {
  AppBarComment,
  CommentReceivedPlatform,
  CommentResponsePlatform,
  ResponseCommentSection,
  SeparatorLineDate,
} from '@app/features/inbox/presentation/components';
import useCommentsPlatformById from '@app/features/inbox/presentation/hooks/useCommentsPlatformById';
import useSendStatusComment from '@app/features/inbox/presentation/hooks/useSendStatusComment';
import {
  SocialFilterType,
  useInboxPlatformStore,
} from '@app/features/inbox/presentation/stores/InboxPlatformStore';
import {formatDistanceToNowStrict} from 'date-fns';
import {useTranslation} from 'react-i18next';
import {KeyboardAvoidingView, LogBox, Platform, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import tw from 'styles';
import {enUS, es} from 'date-fns/locale';
import DateTimeUtils from '@app/common/utils/DateTimeUtils';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTrackPageView} from '@app/common/hooks/useTrackPageView';
import {useFocusEffect} from '@react-navigation/native';
import {useTabBarStore} from '@app/common/stores/useTabBarStore';

LogBox.ignoreAllLogs(true);

const CommentDetailScreen = () => {
  const {t} = useTranslation();
  const {sendStatusComment} = useSendStatusComment();
  const {commentData, isLoadingCommentData} = useCommentsPlatformById();
  const {currentCommentSelected} = useInboxPlatformStore();
  const {selectedAccount} = useSelectedAccount();
  const currentLocale = t('common.locale.locale.key') === 'es' ? es : enUS;
  const insets = useSafeAreaInsets();
  const {setIsTabBarVisible} = useTabBarStore();
  useTrackPageView('inbox.conversationScreenView');

  const prefixComponent = React.useMemo(() => {
    switch (currentCommentSelected?.platform.toUpperCase()) {
      case SocialFilterType.FACEBOOK:
        return <FacebookIcon />;
      case SocialFilterType.INSTAGRAM:
        return <InstagramColorIcon />;
      case SocialFilterType.GOOGLE_MY_BUSINESS:
        return <GoogleMyBusinessIcon />;
      default:
        return null;
    }
  }, [currentCommentSelected?.platform]);

  useEffect(() => {
    if (currentCommentSelected?.status === CommentPlatformStatusEnum.ANSWERED)
      return;

    sendStatusComment(CommentPlatformStatusEnum.READ);
  }, [
    currentCommentSelected?.platform,
    currentCommentSelected?.platform_comment_id,
    currentCommentSelected?.status,
  ]);

  useFocusEffect(
    React.useCallback(() => {
      setIsTabBarVisible(false);
      return () => {
        setIsTabBarVisible(true);
      };
    }, []),
  );

  const {
    account_image = '',
    comment_user_name = '',
    rating = 0,
    comment = '',
    created_at = new Date().toISOString(),
    client_reply = '',
    updated_at = new Date().toISOString(),
    ai_response_proposal = [],
  } = (commentData?.comment || {}) as CommentPlatformEntity;

  return (
    <>
      <View style={tw`justify-between flex-1 pt-[${insets.top}px]`}>
        <View style={tw`flex-1`}>
          <AppBarComment
            leadingIcon="close"
            platformIcon={prefixComponent}
            name_user={comment_user_name || 'Unknown User'}
            image_uri={isImageProfile(account_image)}
            last_activity={formatDistanceToNowStrict(new Date(updated_at), {
              locale: currentLocale,
            })}
          />

          <ScrollView style={tw``}>
            <SeparatorLineDate
              date={DateTimeUtils.formatDateTime(updated_at, {
                day: 'numeric',
                month: 'short',
                weekday: 'long',
              })}
            />

            <View style={tw`flex-col px-6 w-full`}>
              <CommentReceivedPlatform
                account_image={isImageProfile(account_image)}
                rating={rating}
                comment={comment}
                created_at={created_at}
              />

              <CommentResponsePlatform
                client_reply={client_reply}
                updated_at={updated_at}
                profile_image={isImageProfile(
                  selectedAccount?.logoUrl as string,
                )}
              />
            </View>
          </ScrollView>
        </View>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={-insets.bottom}>
          <View style={tw`pb-[${insets.bottom}px] bg-white`}>
            <ResponseCommentSection
              ai_response_proposal={ai_response_proposal}
              platform_comment_id={
                currentCommentSelected?.platform_comment_id as string
              }
              client_reply={client_reply}
            />
          </View>
        </KeyboardAvoidingView>
      </View>
      {isLoadingCommentData && (
        <LoadingIndicator
          text={t('socialMediaConnectScreen.socialAuth.loading')}
        />
      )}
    </>
  );
};

export default React.memo(CommentDetailScreen);
