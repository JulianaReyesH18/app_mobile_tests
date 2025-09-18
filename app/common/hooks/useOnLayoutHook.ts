import {useCallback, useState} from 'react';
import {LayoutChangeEvent} from 'react-native';

const useOnLayoutHook = () => {
  const [location, setLocation] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  }>({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  const checkLocation = useCallback((event: LayoutChangeEvent) => {
    event.currentTarget.measure((x, y, width, height, pageX, pageY) => {
      setLocation({x: pageX, y: pageY, width, height});
    });
  }, []);

  return {
    checkLocation,
    x: location.x,
    y: location.y,
    width: location.width,
    height: location.height,
  };
};

export {useOnLayoutHook};
