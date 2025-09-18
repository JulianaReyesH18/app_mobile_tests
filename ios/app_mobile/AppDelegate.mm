#import "AppDelegate.h"
#import <Firebase.h>
#import "RNCConfig.h"
#import <react/config/ReactNativeConfig.h>
#import <React/RCTBundleURLProvider.h>
#import "RNBootSplash.h"
#import <GoogleMaps/GoogleMaps.h>
#import "React/RCTLinkingManager.h"
#import <AVFoundation/AVFoundation.h> 

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  // Add support for google maps on iOS
  // [GMSServices provideAPIKey:@"AIzaSyABIvgG_IgTkCBG-5YW4q_qo8eNpb38wfk"];
  NSString *googleMapsApiKey = [RNCConfig envFor:@"GOOGLE_MAPS_API_KEY"];
  [GMSServices provideAPIKey:googleMapsApiKey];
  [[AVAudioSession sharedInstance] setCategory:AVAudioSessionCategoryPlayback error:nil];
  [[AVAudioSession sharedInstance] setActive:YES error:nil];

  [FIRApp configure];
  // Set environment variable from ReactNativeConfig
  NSString *envFile = [[RNCConfig env] objectForKey:@"ENVFILE"];
  if (envFile) {
    setenv("ENVFILE", [envFile UTF8String], 1);
  }
  

  self.moduleName = @"app_mobile";
  // You can add your custom initial props in the dictionary below.
  // They will be passed down to the ViewController used by React Native.
  self.initialProps = @{};

  return [super application:application didFinishLaunchingWithOptions:launchOptions];
}

- (BOOL)application:(UIApplication *)application openURL:(NSURL *)url options:(NSDictionary<UIApplicationOpenURLOptionsKey,id> *)options
{
  return [RCTLinkingManager application:application openURL:url options:options];
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
  return [self getBundleURL];
}

- (NSURL *)getBundleURL
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

@end

