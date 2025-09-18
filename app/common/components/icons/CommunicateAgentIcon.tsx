import * as React from 'react';
import Svg, {Path, SvgProps, G} from 'react-native-svg';

function CommunicateAgentIcon({fill, width, height, ...props}: SvgProps) {
  return (
    <Svg
      width={width ?? 30}
      height={height ?? 30}
      viewBox="0 0 25 25"
      fill="none"
      {...props}>
      <G id="Icon">
        <Path
          id="Union"
          d="M20.283 10.8559H11.956V14.3069H16.748C16.302 16.4999 14.435 17.7599 11.956 17.7599C9.03297 17.7599 6.67697 15.4039 6.67697 12.4799C6.67697 9.55687 9.03297 7.20088 11.956 7.20088C13.215 7.20088 14.353 7.64788 15.246 8.37888L17.846 5.77988C16.262 4.39888 14.231 3.54688 11.956 3.54688C7.00197 3.54688 3.02197 7.52588 3.02197 12.4809C3.02197 17.4359 7.00097 21.4149 11.956 21.4149C16.423 21.4149 20.485 18.1659 20.485 12.4809C20.485 11.9529 20.404 11.3839 20.283 10.8559Z"
          fill={fill ?? '#6E3FF3'}
        />
        <Path
          id="Union"
          d="M19 15.5L18 20.5H20V24.5L23.975 18.5H22L23 15.5H19Z"
          fill={fill ?? '#F2AE40'}
        />
      </G>
    </Svg>
  );
}

export default CommunicateAgentIcon;
