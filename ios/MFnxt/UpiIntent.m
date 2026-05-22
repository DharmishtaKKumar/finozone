#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(UpiIntent, NSObject)

RCT_EXTERN_METHOD(launchUpi:(NSString *)uri
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(launchApp:(NSString *)uri
                  packageName:(NSString *)packageName
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(getInstalledUpiApps:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end
