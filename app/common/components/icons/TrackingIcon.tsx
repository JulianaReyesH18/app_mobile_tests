import * as React from 'react';
import Svg, {Path, G, SvgProps} from 'react-native-svg';
import tw from 'styles';

function TrackingIcon(props: SvgProps) {
  return (
    <Svg
      width={props.width ?? 24}
      height={props.height ?? 24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}>
      <G id="jm/icons">
        <G id="Union">
          <Path
            d="M9 6C9 7.65685 7.65685 9 6 9C4.34315 9 3 7.65685 3 6C3 4.34315 4.34315 3 6 3C7.65685 3 9 4.34315 9 6Z"
            fill={props.fill ?? tw.color('purpleSecondary')}
          />
          <Path
            d="M21 18C21 19.6569 19.6569 21 18 21C16.3431 21 15 19.6569 15 18C15 16.3431 16.3431 15 18 15C19.6569 15 21 16.3431 21 18Z"
            fill={props.fill ?? tw.color('purpleSecondary')}
          />
          <Path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M17 7H6V5H17C17.7632 5 18.7279 5.35166 19.4997 5.96913C20.3032 6.61195 21 7.62826 21 9C21 10.3717 20.3032 11.3881 19.4997 12.0309C18.7279 12.6483 17.7632 13 17 13H7C6.85843 13 6.30467 13.0946 5.80947 13.4288C5.36825 13.7267 5 14.1884 5 15C5 15.8116 5.36825 16.2733 5.80947 16.5712C6.30468 16.9054 6.85843 17 7 17H18V19H7C6.4749 19 5.52866 18.7946 4.69053 18.2288C3.79842 17.6267 3 16.5884 3 15C3 13.4116 3.79842 12.3733 4.69053 11.7712C5.52866 11.2054 6.47491 11 7 11H17C17.2368 11 17.7721 10.8517 18.2503 10.4691C18.6968 10.1119 19 9.62825 19 9C19 8.37175 18.6968 7.88805 18.2503 7.53087C17.7721 7.14834 17.2368 7 17 7Z"
            fill={props.fill ?? tw.color('purpleSecondary')}
          />
        </G>
      </G>
    </Svg>
  );
}

export default TrackingIcon;
