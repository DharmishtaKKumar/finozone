  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.AuthContext = undefined;
  exports.default = App;
  exports.toastConfig = undefined;
  var _asyncToGenerator2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[1]));
  var _slicedToArray2 = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[2]));
  var _react = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[3]));
  var _reactNative = _$$_REQUIRE(_dependencyMap[4]);
  var _native = _$$_REQUIRE(_dependencyMap[5]);
  var _stack = _$$_REQUIRE(_dependencyMap[6]);
  var _reactNativeSafeAreaContext = _$$_REQUIRE(_dependencyMap[7]);
  var _bottomTabs = _$$_REQUIRE(_dependencyMap[8]);
  var _drawer = _$$_REQUIRE(_dependencyMap[9]);
  var _reactNativeVectorIcons = _$$_REQUIRE(_dependencyMap[10]);
  var _reactNativeEncryptedStorage = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[11]));
  var _reactNativeOnesignal = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[12]));
  var _reactNativeConfig = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[13]));
  var _reactNativeCodePush = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[14]));
  var _reactRedux = _$$_REQUIRE(_dependencyMap[15]);
  var _reactNativeToastMessage = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[16]));
  var _Theme = _$$_REQUIRE(_dependencyMap[17]);
  var _Home = _$$_REQUIRE(_dependencyMap[18]);
  var _Portfolio = _$$_REQUIRE(_dependencyMap[19]);
  var _selection = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[20]));
  var _tabElement = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[21]));
  var _Auth = _$$_REQUIRE(_dependencyMap[22]);
  var _Explore = _$$_REQUIRE(_dependencyMap[23]);
  var _Goal = _$$_REQUIRE(_dependencyMap[24]);
  var _drawerContent = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[25]));
  var _Order = _$$_REQUIRE(_dependencyMap[26]);
  var _KYC_status = _$$_REQUIRE(_dependencyMap[27]);
  var _KYC = _$$_REQUIRE(_dependencyMap[28]);
  var _Profile = _$$_REQUIRE(_dependencyMap[29]);
  var _Sip = _$$_REQUIRE(_dependencyMap[30]);
  var _Other = _$$_REQUIRE(_dependencyMap[31]);
  var _Store = _$$_REQUIRE(_dependencyMap[32]);
  var _web = _$$_REQUIRE(_dependencyMap[33]);
  var _effects = _$$_REQUIRE(_dependencyMap[34]);
  var _jsxRuntime = _$$_REQUIRE(_dependencyMap[35]);
  function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function _getRequireWildcardCache(e) { return e ? t : r; })(e); }
  function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
  Icon = (0, _reactNativeVectorIcons.createIconSetFromIcoMoon)(_selection.default);
  _reactNative.LogBox.ignoreAllLogs();
  var AuthContext = exports.AuthContext = _react.default.createContext();
  var Stack = (0, _stack.createStackNavigator)();
  var Tab = (0, _bottomTabs.createBottomTabNavigator)();
  var Drawer = (0, _drawer.createDrawerNavigator)();
  var toastConfig = exports.toastConfig = {
    success: function success(props) {
      return (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.row, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.borderRadius8, _Theme.Styles.margin8, _Theme.Styles.height48],
        children: (0, _jsxRuntime.jsx)(_reactNativeToastMessage.BaseToast, Object.assign({}, props, {
          style: [_Theme.Styles.fullWidth, _Theme.Styles.fullHeight, _Theme.Styles.row, _Theme.Styles.borderLeftColorPrimary],
          contentContainerStyle: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.backgroundColorPrimary],
          text1Style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight22, _Theme.Styles.colorWhite],
          text1NumberOfLines: 10,
          renderTrailingIcon: function renderTrailingIcon() {
            return (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.justifyCenter, _Theme.Styles.paddingRight16, _Theme.Styles.backgroundColorPrimary, _Theme.Styles.borderTopRightRadius8, _Theme.Styles.borderBottomRightRadius8],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: 'close',
                size: _Theme.CONSTANTS.Width24,
                color: _Theme.COLORS.WHITE
              })
            });
          }
        }))
      });
    },
    failure: function failure(props) {
      return (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.row, _Theme.Styles.backgroundColorErrRed, _Theme.Styles.borderRadius8, _Theme.Styles.margin8, _Theme.Styles.height48],
        children: (0, _jsxRuntime.jsx)(_reactNativeToastMessage.BaseToast, Object.assign({}, props, {
          style: [_Theme.Styles.fullWidth, _Theme.Styles.fullHeight, _Theme.Styles.row, _Theme.Styles.borderLeftColorErrRed],
          contentContainerStyle: [_Theme.Styles.paddingHorizontal16, _Theme.Styles.backgroundColorErrRed],
          text1Style: [_Theme.Styles.fontSize12, _Theme.Styles.manropeRegular, _Theme.Styles.lineHeight22, _Theme.Styles.colorWhite],
          text1NumberOfLines: 10,
          renderTrailingIcon: function renderTrailingIcon() {
            return (0, _jsxRuntime.jsx)(_reactNative.View, {
              style: [_Theme.Styles.justifyCenter, _Theme.Styles.paddingRight16, _Theme.Styles.backgroundColorErrRed, _Theme.Styles.borderTopRightRadius8, _Theme.Styles.borderBottomRightRadius8],
              children: (0, _jsxRuntime.jsx)(Icon, {
                name: 'close',
                size: _Theme.CONSTANTS.Width24,
                color: _Theme.COLORS.WHITE
              })
            });
          }
        }))
      });
    },
    null: function _null(props) {
      return (0, _jsxRuntime.jsx)(_reactNative.View, {
        style: [_Theme.Styles.row, _Theme.Styles.borderRadius8, _Theme.Styles.margin8, _Theme.Styles.height48, _Theme.Styles.marginHorizontal16, _Theme.Styles.backgroundColorErrRed]
      });
    }
  };
  function DrawerScreen(_ref) {
    var navigation = _ref.navigation;
    return (0, _jsxRuntime.jsx)(Drawer.Navigator, {
      drawerContent: function drawerContent(props, navigation) {
        return (0, _jsxRuntime.jsx)(_drawerContent.default, Object.assign({}, props));
      },
      screenOptions: {
        drawerStyle: {
          width: _Theme.CONSTANTS.Width280,
          overflow: 'hidden'
        },
        drawerType: 'front'
      },
      children: (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "Tabs",
        component: Tabs,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      })
    });
  }
  function Tabs() {
    return (0, _jsxRuntime.jsxs)(Tab.Navigator, {
      screenOptions: {
        headerShown: false,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          height: _Theme.CONSTANTS.Height72,
          backgroundColor: '#fff',
          shadowoffset: {
            width: 0,
            height: 12
          },
          shadowColor: '#EBEBEB',
          shadowopacity: 0.58,
          shadowradius: 6,
          elevation: 14
        }
      },
      children: [(0, _jsxRuntime.jsx)(Tab.Screen, {
        name: "home-screen",
        component: HomeStackScreen,
        options: function options(_ref2) {
          var route = _ref2.route;
          return {
            tabBarIcon: function tabBarIcon(_ref3) {
              var tintColor = _ref3.tintColor,
                focused = _ref3.focused;
              return (0, _jsxRuntime.jsx)(_tabElement.default, {
                index: 0,
                isFocused: focused
              });
            }
          };
        }
      }), (0, _jsxRuntime.jsx)(Tab.Screen, {
        name: "life-goals-stack",
        component: LifeGoalsStackScreen,
        options: function options(_ref4) {
          var route = _ref4.route;
          return {
            tabBarIcon: function tabBarIcon(_ref5) {
              var tintColor = _ref5.tintColor,
                focused = _ref5.focused;
              return (0, _jsxRuntime.jsx)(_tabElement.default, {
                index: 1,
                isFocused: focused
              });
            }
          };
        }
      }), (0, _jsxRuntime.jsx)(Tab.Screen, {
        name: "explore-stack",
        component: ExploreStackScreen,
        options: function options(_ref6) {
          var route = _ref6.route;
          return {
            tabBarIcon: function tabBarIcon(_ref7) {
              var tintColor = _ref7.tintColor,
                focused = _ref7.focused;
              return (0, _jsxRuntime.jsx)(_tabElement.default, {
                index: 2,
                isFocused: focused
              });
            }
          };
        }
      }), (0, _jsxRuntime.jsx)(Tab.Screen, {
        name: "portfolio-stack",
        component: PortfolioStackScreen,
        options: function options(_ref8) {
          var route = _ref8.route;
          return {
            tabBarIcon: function tabBarIcon(_ref9) {
              var tintColor = _ref9.tintColor,
                focused = _ref9.focused;
              return (0, _jsxRuntime.jsx)(_tabElement.default, {
                index: 3,
                isFocused: focused
              });
            }
          };
        }
      })]
    });
  }
  function HomeStackScreen(_ref10) {
    var navigation = _ref10.navigation;
    return (0, _jsxRuntime.jsx)(Stack.Navigator, {
      headerShown: "none",
      children: (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "home",
        component: _Home.Home,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      })
    });
  }
  function ExploreStackScreen(_ref11) {
    var navigation = _ref11.navigation;
    return (0, _jsxRuntime.jsx)(Stack.Navigator, {
      headerShown: "none",
      children: (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "explore-fund",
        component: _Explore.Fund,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      })
    });
  }
  function LifeGoalsStackScreen(_ref12) {
    var navigation = _ref12.navigation;
    return (0, _jsxRuntime.jsx)(Stack.Navigator, {
      headerShown: "none",
      children: (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "life-goals",
        component: _Goal.LifeGoals,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      })
    });
  }
  function PortfolioStackScreen(_ref13) {
    var navigation = _ref13.navigation;
    return (0, _jsxRuntime.jsx)(Stack.Navigator, {
      headerShown: "none",
      children: (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "my-portfolio",
        component: _Portfolio.Portfolio,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      })
    });
  }
  function SignedIn() {
    return (0, _jsxRuntime.jsxs)(Stack.Navigator, {
      children: [(0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "DrawerScreen",
        component: DrawerScreen,
        options: Object.assign({
          headerShown: false,
          gestureEnabled: true
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "Tabs",
        component: Tabs,
        options: Object.assign({
          headerShown: false,
          gestureEnabled: true
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "fundDetail",
        component: _Explore.FundDetail,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "direct-investment",
        component: _Explore.DirectInvestment,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "invest",
        component: _Goal.Invest,
        options: Object.assign({
          headerShown: false,
          gestureEnabled: false
        }, _stack.TransitionPresets.ModalSlideFromBottomIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "orders",
        component: _Order.Orders,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "kyc-status",
        component: _KYC_status.KycPersonalDetailStatus,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "webview",
        component: _web.Webview,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "sip",
        component: _Sip.Sip,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "profile",
        component: _Profile.Profile,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "updateBank",
        component: _Profile.UpdateBank,
        options: Object.assign({
          cardStyle: {
            backgroundColor: _Theme.COLORS.MODAL
          },
          presentation: 'transparentModal',
          headerShown: false,
          cardOverlayEnabled: false
        }, _stack.TransitionPresets.ModalSlideFromBottomIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "edit-sip",
        component: _Sip.EditSip,
        options: Object.assign({
          cardStyle: {
            backgroundColor: _Theme.COLORS.MODAL
          },
          presentation: 'transparentModal',
          headerShown: false,
          cardOverlayEnabled: false
        }, _stack.TransitionPresets.ModalSlideFromBottomIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "orderDetail",
        component: _Order.OrderDetail,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "goalDetail",
        component: _Portfolio.GoalDetail,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "fundInvestmentDetail",
        component: _Portfolio.FundInvestmentDetail,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "retirementGoal",
        component: _Goal.Retirement,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "houseGoal",
        component: _Goal.House,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "dreamCarGoal",
        component: _Goal.DreamCar,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "educationGoal",
        component: _Goal.Education,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "emergencyFundGoal",
        component: _Goal.EmergencyFund,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "customGoal",
        component: _Goal.Custom,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "notificationList",
        component: _Home.NotificationList,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "personalDetail",
        component: _KYC.PersonalDetail,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "addressDetail",
        component: _KYC.AddressDetail,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "bankDetail",
        component: _KYC.BankDetail,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "nominee-details",
        component: _KYC.NomineeDetailKyc,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "documents",
        component: _KYC.Documents,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "ipv-video",
        component: _KYC.IpvVideo,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "reports",
        component: _Other.Reports,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "settings",
        component: _Other.Settings,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "about-us",
        component: _Other.AboutUs,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "managenominee",
        component: _Other.ManageNominee,
        options: Object.assign({
          cardStyle: {
            backgroundColor: _Theme.COLORS.MODAL
          },
          presentation: 'transparentModal',
          headerShown: false,
          cardOverlayEnabled: false
        }, _stack.TransitionPresets.ModalSlideFromBottomIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "invest-more-goal",
        component: _Goal.InvestMoreGoal,
        options: Object.assign({
          cardStyle: {
            backgroundColor: _Theme.COLORS.MODAL
          },
          presentation: 'transparentModal',
          headerShown: false,
          cardOverlayEnabled: false
        }, _stack.TransitionPresets.ModalSlideFromBottomIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "redeem",
        component: _Other.Redeem,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "noInternet",
        component: _Other.NoInternet,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "signIn",
        component: _Auth.SignIn,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "verifyOtp",
        component: _Auth.VerifyOtp,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "signUp",
        component: _Auth.SignUp,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "configurePin",
        component: _Auth.ConfigurePin,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "forgotPin",
        component: _Auth.ForgotPin,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "unlock",
        component: _Auth.Unlock,
        options: Object.assign({
          headerShown: false,
          gestureEnabled: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      }), (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "update",
        component: _Other.Update,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      })]
    });
  }
  function IntroductionStack() {
    return (0, _jsxRuntime.jsx)(Stack.Navigator, {
      children: (0, _jsxRuntime.jsx)(Stack.Screen, {
        name: "introduction",
        component: _Auth.Introduction,
        options: Object.assign({
          headerShown: false
        }, _stack.TransitionPresets.SlideFromRightIOS)
      })
    });
  }
  function App() {
    var _useReducer = (0, _react.useReducer)(function (prevState, action) {
        switch (action.type) {
          case 'RESTORE_TOKEN':
            return Object.assign({}, prevState, {
              type: 'RESTORE_TOKEN',
              completed: true,
              appInstallationStatus: action.appInstallationStatus
            });
          case 'OLD_USER':
            return Object.assign({}, prevState, {
              type: 'OLD_USER',
              completed: true,
              appInstallationStatus: action.appInstallationStatus
            });
        }
      }, {
        type: 'APP_LOADING',
        completed: false,
        appInstallationStatus: false
      }),
      _useReducer2 = (0, _slicedToArray2.default)(_useReducer, 2),
      state = _useReducer2[0],
      dispatch = _useReducer2[1];
    var _initializeOneSignal = function _initializeOneSignal() {
      var onesignal_id = _reactNativeConfig.default.ONESIGNAL_APPID;
      _reactNativeOnesignal.default.setAppId(onesignal_id);
      _reactNativeOnesignal.default.promptForPushNotificationsWithUserResponse();
      _reactNativeOnesignal.default.setNotificationWillShowInForegroundHandler(function (notificationReceivedEvent) {
        var notification = notificationReceivedEvent.getNotification();
        var data = notification.additionalData;
        notificationReceivedEvent.complete(notification);
      });
      _reactNativeOnesignal.default.setNotificationOpenedHandler(function (notification) {
        console.log("OneSignal: notification opened:", notification);
      });
    };
    function _syncCodepush() {
      _reactNativeCodePush.default.sync({
        updateDialog: false,
        installMode: _reactNativeCodePush.default.InstallMode.ON_NEXT_RESUME,
        minimumBackgroundDuration: 60,
        rollbackRetryOptions: {
          delayInHours: 1,
          maxRetryAttempts: 3
        }
      }, _codePushStatusDidChange.bind());
    }
    function _codePushStatusDidChange(syncStatus) {
      switch (syncStatus) {
        case _reactNativeCodePush.default.SyncStatus.CHECKING_FOR_UPDATE:
          console.log("Checking for update.");
          break;
        case _reactNativeCodePush.default.SyncStatus.DOWNLOADING_PACKAGE:
          console.log('Downloading package.');
          break;
        case _reactNativeCodePush.default.SyncStatus.AWAITING_USER_ACTION:
          console.log('Awaiting user action.');
          break;
        case _reactNativeCodePush.default.SyncStatus.INSTALLING_UPDATE:
          console.log('Installing update');
          break;
        case _reactNativeCodePush.default.SyncStatus.UP_TO_DATE:
          console.log('App up to date.');
          break;
        case _reactNativeCodePush.default.SyncStatus.UPDATE_IGNORED:
          console.log('Update cancelled by user');
          break;
        case _reactNativeCodePush.default.SyncStatus.UPDATE_INSTALLED:
          console.log('Update installed and will be applied on restart.');
          break;
        case _reactNativeCodePush.default.SyncStatus.UNKNOWN_ERROR:
          console.log('An unknown error occurred.');
          break;
      }
    }
    var authContext = _react.default.useMemo(function () {
      return {
        oldUer: function () {
          var _oldUer = (0, _asyncToGenerator2.default)(function* () {
            dispatch({
              type: 'OLD_USER',
              appInstallationStatus: false
            });
          });
          function oldUer() {
            return _oldUer.apply(this, arguments);
          }
          return oldUer;
        }()
      };
    }, []);
    (0, _react.useEffect)(function () {
      var _bootStrapAsync = function () {
        var _ref14 = (0, _asyncToGenerator2.default)(function* () {
          var refresh_token = null;
          var app_installation_status = null;
          try {
            refresh_token = yield _reactNativeEncryptedStorage.default.getItem('@USER_TOKEN');
            app_installation_status = yield _reactNativeEncryptedStorage.default.getItem('@NEW_USER');
            if (app_installation_status == null) {
              dispatch({
                type: 'RESTORE_TOKEN',
                completed: true,
                appInstallationStatus: true
              });
              return;
            }
            if (refresh_token != null) {
              _Store.Store.dispatch({
                type: 'UPDATE_REFRESH_TOKEN',
                payload: refresh_token
              });
            }
            dispatch({
              type: 'RESTORE_TOKEN',
              appInstallationStatus: false
            });
          } catch (e) {
            console.log('_bootStrapAsync  || catch error', e);
          }
        });
        return function _bootStrapAsync() {
          return _ref14.apply(this, arguments);
        };
      }();
      if (_reactNative.Platform.OS == 'android') {
        _initializeOneSignal();
      }
      _bootStrapAsync();
      if (_reactNativeConfig.default.ENV == 'prod') {
        _syncCodepush();
      }
    }, []);
    return (0, _jsxRuntime.jsx)(_reactRedux.Provider, {
      store: _Store.Store,
      children: (0, _jsxRuntime.jsx)(AuthContext.Provider, {
        value: authContext,
        children: (0, _jsxRuntime.jsxs)(_reactNativeSafeAreaContext.SafeAreaProvider, {
          children: [(0, _jsxRuntime.jsx)(_native.NavigationContainer, {
            children: state.completed == true ? state.appInstallationStatus == true ? (0, _jsxRuntime.jsx)(IntroductionStack, {}) : (0, _jsxRuntime.jsx)(SignedIn, {}) : null
          }), (0, _jsxRuntime.jsx)(_reactNativeToastMessage.default, {
            position: "bottom",
            bottomOffset: 20,
            config: toastConfig,
            autoHide: true,
            onPress: function onPress() {
              return _reactNativeToastMessage.default.hide();
            }
          })]
        })
      })
    });
  }
