import React, {createContext, useCallback, useState} from 'react';

import {IPlacementProposalsContextProvider} from '@app/features/proposals/presentation/components/ProposalStrategyWrapper/types';

import {useOnLayoutHook} from '@common/hooks/useOnLayoutHook';
import {LayoutChangeEvent} from 'react-native';

const PlacementProposalContext =
  createContext<IPlacementProposalsContextProvider>({
    isDemo: false,
    setDemo: (_isDemo: boolean) => {},
    xApproveIcon: 0,
    yApproveIcon: 0,
    onLayoutApproveIcon: (_event: LayoutChangeEvent) => {},
    xRejectIcon: 0,
    yRejectIcon: 0,
    onLayoutRejectIcon: (_event: LayoutChangeEvent) => {},
    xEditIcon: 0,
    yEditIcon: 0,
    onLayoutEditIcon: (_event: LayoutChangeEvent) => {},
    xSwipUpIcon: 0,
    ySwipUpIcon: 0,
    onLayoutSwipUpIcon: (_event: LayoutChangeEvent) => {},
    xCalendar: 0,
    yCalendar: 0,
    onLayoutCalendar: (_event: LayoutChangeEvent) => {},
    xCarouselCount: 0,
    yCarouselCount: 0,
    onLayoutCarouselCount: (_event: LayoutChangeEvent) => {},
    yCard: 0,
    heightCard: 0,
    onLayoutCard: (_event: LayoutChangeEvent) => {},
  });

const PlacementProposalContextProvider = (props: {
  children: React.ReactNode;
}) => {
  const [isDemo, setIsDemo] = useState(false);

  const setDemo = useCallback((demo: boolean) => {
    setIsDemo(demo);
  }, []);

  const {
    x: xApproveIcon,
    y: yApproveIcon,
    checkLocation: onLayoutApproveIcon,
  } = useOnLayoutHook();

  const {
    x: xRejectIcon,
    y: yRejectIcon,
    checkLocation: onLayoutRejectIcon,
  } = useOnLayoutHook();

  const {
    x: xEditIcon,
    y: yEditIcon,
    checkLocation: onLayoutEditIcon,
  } = useOnLayoutHook();

  const {
    x: xSwipUpIcon,
    y: ySwipUpIcon,
    checkLocation: onLayoutSwipUpIcon,
  } = useOnLayoutHook();

  const {
    x: xCalendar,
    y: yCalendar,
    checkLocation: onLayoutCalendar,
  } = useOnLayoutHook();

  const {
    x: xCarouselCount,
    y: yCarouselCount,
    checkLocation: onLayoutCarouselCount,
  } = useOnLayoutHook();

  const {
    x: xCard,
    y: yCard,
    width: widthCard,
    height: heightCard,
    checkLocation: onLayoutCard,
  } = useOnLayoutHook();

  const contextValue = {
    xApproveIcon,
    yApproveIcon,
    onLayoutApproveIcon,
    xRejectIcon,
    yRejectIcon,
    onLayoutRejectIcon,
    xEditIcon,
    yEditIcon,
    onLayoutEditIcon,
    xSwipUpIcon,
    ySwipUpIcon,
    onLayoutSwipUpIcon,
    xCalendar,
    yCalendar,
    onLayoutCalendar,
    isDemo,
    setDemo,
    xCarouselCount,
    yCarouselCount,
    onLayoutCarouselCount,
    xCard,
    yCard,
    widthCard,
    heightCard,
    onLayoutCard,
  };

  return (
    <PlacementProposalContext.Provider value={contextValue}>
      {props.children}
    </PlacementProposalContext.Provider>
  );
};

export {PlacementProposalContextProvider, PlacementProposalContext};
