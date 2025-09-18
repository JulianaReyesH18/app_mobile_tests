import MobileAltIcon from '@app/common/components/icons/MobileAltIcon';
import LaptopIcon from '@app/common/components/icons/LaptopIcon';
import InstagramAltIcon from '@app/common/components/icons/InstagramAltIcon';
import SearchIcon from '@app/common/components/icons/SearchIcon';
import GoogleIcon from '@app/common/components/icons/GoogleIcon';
import GoogleEnergyIcon from '@app/common/components/icons/GoogleEnergyIcon';
import GalleryEnergyIcon from '@app/common/components/icons/GalleryEnergyIcon';
import SupportEnergyIcon from '@app/common/components/icons/SupportEnergyIcon';
import HeartIcon from '@app/common/components/icons/HeartIcon';
import BrainIcon from '@app/common/components/icons/BrainIcon';
import InstagramAltEnergyIcon from '@app/common/components/icons/InstagramAltEnergy';

export const ServiceIcon = {
  app_orbidi: <MobileAltIcon />,
  your_web: <LaptopIcon />,
  your_networks: <InstagramAltIcon />,
  your_positioning: <SearchIcon />,
  your_presence_on_google: <GoogleIcon />,
  google_pack: <GoogleEnergyIcon />,
  instagram_ads: <InstagramAltEnergyIcon />,
  google_ads: <GoogleEnergyIcon />,
  photo_session: <GalleryEnergyIcon />,
  advanced_advice: <SupportEnergyIcon />,
  support: <HeartIcon />,
  academy: <BrainIcon />,
} as {[key: string]: JSX.Element};
