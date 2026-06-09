  var _interopRequireDefault = _$$_REQUIRE(_dependencyMap[0]);
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.default = undefined;
  var _reactNative = _$$_REQUIRE(_dependencyMap[1]);
  var _colors = _interopRequireWildcard(_$$_REQUIRE(_dependencyMap[2]));
  var _constants = _interopRequireDefault(_$$_REQUIRE(_dependencyMap[3]));
  function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function _interopRequireWildcard(e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]); return f; })(e, t); }
  var _default = exports.default = _reactNative.StyleSheet.create({
    flexOne: {
      flex: 1
    },
    flexTwo: {
      flex: 2
    },
    flexThree: {
      flex: 3
    },
    flex10: {
      flex: 0.1
    },
    flex20: {
      flex: 0.2
    },
    flex30: {
      flex: 0.3
    },
    flex40: {
      flex: 0.4
    },
    flex50: {
      flex: 0.5
    },
    flex60: {
      flex: 0.6
    },
    flex70: {
      flex: 0.7
    },
    flex80: {
      flex: 0.8
    },
    flex90: {
      flex: 0.9
    },
    flexGrowOne: {
      flexGrow: 1
    },
    flexShrink: {
      flexShrink: 1
    },
    justifyCenter: {
      justifyContent: 'center'
    },
    justifyFlexStart: {
      justifyContent: 'flex-start'
    },
    justifyFlexEnd: {
      justifyContent: 'flex-end'
    },
    alignItemsCenter: {
      alignItems: 'center'
    },
    spaceAround: {
      justifyContent: 'space-around'
    },
    textAlignRight: {
      textAlign: 'right'
    },
    alignItemsFlexEnd: {
      alignItems: 'flex-end'
    },
    alignItemsFlexStart: {
      alignItems: 'flex-start'
    },
    alignContentStart: {
      alignContent: 'flex-start'
    },
    alignContentCenter: {
      alignContent: 'center'
    },
    textAlignCenter: {
      textAlign: 'center'
    },
    row: {
      flexDirection: 'row'
    },
    column: {
      flexDirection: 'column'
    },
    columnReverse: {
      flexDirection: 'column-reverse'
    },
    positionAbsoluteBottom: {
      position: 'absolute',
      bottom: 0
    },
    spaceBetween: {
      justifyContent: 'space-between'
    },
    overFlow: {
      overflow: 'hidden'
    },
    overFlowVisible: {
      overflow: 'visible'
    },
    alignSelfFlexStart: {
      alignSelf: 'flex-start'
    },
    alignSelfFlexEnd: {
      alignSelf: 'flex-end'
    },
    alignSelfCenter: {
      alignSelf: 'center'
    },
    center: {
      alignItems: 'center',
      justifyContent: 'center'
    },
    right: {
      right: 0
    },
    textAlign: {
      textAlign: 'center'
    },
    textAlignLeft: {
      textAlign: 'left'
    },
    underLine: {
      textDecorationLine: 'underline'
    },
    lineThrough: {
      textDecorationLine: 'line-through'
    },
    textUppercase: {
      textTransform: 'uppercase'
    },
    activeZindex: {
      zIndex: 1
    },
    zeroZindex: {
      zIndex: 0
    },
    zeroZindex1: {
      zIndex: 1
    },
    opacityDisable: {
      opacity: 0.4
    },
    flexWrap: {
      flexWrap: 'wrap'
    },
    disabled: {
      opacity: 0.5
    },
    position: {
      position: 'absolute'
    },
    fullWidth: {
      width: _constants.default.FullWidth
    },
    fullWidth48: {
      width: _constants.default.FullWidth48
    },
    fullWidth70: {
      width: _constants.default.FullWidth70
    },
    fullWidth80: {
      width: _constants.default.FullWidth80
    },
    fullWidth90: {
      width: _constants.default.FullWidth90
    },
    fullWidth50: {
      width: _constants.default.FullWidth50
    },
    fullWidth55: {
      width: _constants.default.FullWidth55
    },
    fullHeight: {
      height: '100%'
    },
    fullHeight90: {
      height: '90%'
    },
    fullHeight80: {
      height: '80%'
    },
    fullHeight70: {
      height: '70%'
    },
    fullHeight60: {
      height: '60%'
    },
    fullHeight50: {
      height: '50%'
    },
    CatamaranExtraBold: {
      fontFamily: 'Catamaran-ExtraBold'
    },
    CatamaranSemiBold: {
      fontFamily: 'Catamaran-SemiBold'
    },
    CatamaranBold: {
      fontFamily: 'Catamaran-Bold'
    },
    CatamaranMedium: {
      fontFamily: 'Catamaran-Medium'
    },
    CatamaranRegular: {
      fontFamily: 'Catamaran-Regular'
    },
    CatamaranRegularItalic: {
      fontFamily: 'Catamaran-Italic'
    },
    CatamaranLight: {
      fontFamily: 'Catamaran-Light'
    },
    CatamaranThin: {
      fontFamily: 'Catamaran-Thin'
    },
    ManropeRegular: {
      fontFamily: 'Manrope-Regular'
    },
    ManropeMedium: {
      fontFamily: 'Manrope-Medium'
    },
    ManropeSemiBold: {
      fontFamily: 'Manrope-SemiBold'
    },
    ManropeBold: {
      fontFamily: 'Manrope-Bold'
    },
    ManropeItalic: {
      fontFamily: 'Manrope-Italic'
    },
    backgroundColorModal: {
      backgroundColor: _colors.default.MODAL
    },
    backgroundColorBlackGradient: {
      backgroundColor: _colors.default.BLACK_GRADIENT
    },
    backgroundColorGradientGreen: {
      backgroundColor: _colors.default.GRADIENT_GREEN
    },
    backgroundColorWhite: {
      backgroundColor: _colors.default.WHITE
    },
    backgroundColorDarkerGreen: {
      backgroundColor: _colors.default.DARKER_GREEN
    },
    backgroundColorWhiteSmoke: {
      backgroundColor: _colors.default.WHITE_SMOKE
    },
    backgroundColorLightCream: {
      backgroundColor: _colors.default.LIGHT_CREAM
    },
    backgroundColorLightishGreen: {
      backgroundColor: _colors.default.LIGHTISH_GREEN
    },
    backgroundColorLiteGrey: {
      backgroundColor: _colors.default.LITE_GREY
    },
    backgroundColorWhiteOut: {
      backgroundColor: _colors.default.WHITE_OUT
    },
    backgroundColorGhostWhite: {
      backgroundColor: _colors.default.GHOST_WHITE
    },
    backgroundColorVistaWhite: {
      backgroundColor: _colors.default.VISTA_WHITE
    },
    backgroundColorGreyWhite: {
      backgroundColor: _colors.default.GREY_WHITE
    },
    backgroundColorSnowSolid: {
      backgroundColor: _colors.default.SNOW_SOLID
    },
    backgroundColorPrimary: {
      backgroundColor: _colors.default.PRIMARY_COLOR
    },
    backgroundColorGreen: {
      backgroundColor: _colors.default.GREEN
    },
    backgroundColorButton: {
      backgroundColor: _colors.default.BUTTON_COLOR
    },
    backgroundColorTealBlue: {
      backgroundColor: _colors.default.TEAL_BLUE
    },
    backgroundColorElfGreen: {
      backgroundColor: _colors.default.ELF_GREEN
    },
    backgroundColorPeriwinkle: {
      backgroundColor: _colors.default.PERIWINKLE
    },
    backgroundColorDarkishGrey: {
      backgroundColor: _colors.default.DARKISH_GREY
    },
    backgroundColorSecondary: {
      backgroundColor: _colors.default.SECONDARY_COLOR
    },
    backgroundColorChartGreen: {
      backgroundColor: _colors.default.CHART_GREEN
    },
    backgroundColorOrange: {
      backgroundColor: _colors.default.ORANGE
    },
    backgroundColorAlertOrangeDull: {
      backgroundColor: _colors.default.ALERT_ORANGE_DULL
    },
    backgroundColorBluePurple: {
      backgroundColor: _colors.default.MAXIMUM_BLUE_PURPLE
    },
    backgroundColorHawkesBlue: {
      backgroundColor: _colors.default.HAWKES_BLUE
    },
    backgroundColorPiggyPink: {
      backgroundColor: _colors.default.PIGGY_PINK
    },
    backgroundColorErrRed: {
      backgroundColor: _colors.default.ERR_RED
    },
    backgroundColorVeryLightPink: {
      backgroundColor: _colors.default.VERY_LIGHT_PINK
    },
    backgroundColorSpringGreen: {
      backgroundColor: _colors.default.MEDIUM_SPRING_GREEN
    },
    backgroundColorVeryLightBlue: {
      backgroundColor: _colors.default.VERY_LIGHT_BLUE
    },
    backgroundColorAliceBlue: {
      backgroundColor: _colors.default.ALICE_BLUE
    },
    backgroundColorLightBlue: {
      backgroundColor: _colors.default.LIGHT_BLUE
    },
    backgroundColorLightGreyBlue: {
      backgroundColor: _colors.default.LIGHT_GREY_BLUE
    },
    backgroundColorGreyGradient: {
      backgroundColor: _colors.default.GREY_GRADIENT
    },
    backgroundColorZircon: {
      backgroundColor: _colors.default.ZIRCON
    },
    backgroundColorRed: {
      backgroundColor: _colors.default.RED
    },
    backgroundColorPastleYellow: {
      backgroundColor: _colors.default.PASTLE_YELOW
    },
    backgroundColorPastleGreen: {
      backgroundColor: _colors.default.PASTLE_GREEN
    },
    backgroundColorSailBlue: {
      backgroundColor: _colors.default.SAIL_BLUE
    },
    backgroundColorCrayolaGreen: {
      backgroundColor: _colors.default.CRAYOLA_GREEN
    },
    backgroundColorCream: {
      backgroundColor: _colors.default.CREAM
    },
    backgroundColorAquaGreen: {
      backgroundColor: _colors.default.AQUA_GREEN
    },
    backgroundColorLiteLightGreyish: {
      backgroundColor: _colors.default.LITE_LIGHT_GREYISH
    },
    backgroundColorLiteDarkGreyish: {
      backgroundColor: _colors.default.LITE_DARK_GREYISH
    },
    backgroundColorLiteGrey: {
      backgroundColor: _colors.default.LITE_GREY
    },
    backgroundColorRoseRed: {
      backgroundColor: _colors.default.ROSE_RED
    },
    backgroundColorLavender: {
      backgroundColor: _colors.default.LAVENDAR
    },
    backgroundColorLavenderBlue: {
      backgroundColor: _colors.default.LAVENDER_BLUE
    },
    backgroundColorLavenderBlush: {
      backgroundColor: _colors.default.LAVENDER_BLUSH
    },
    backgroundColorGainsBoro: {
      backgroundColor: _colors.default.GAINSBORO
    },
    backgroundColorLightSilver: {
      backgroundColor: _colors.default.LIGHT_SILVER
    },
    backgroundColorSoftPeachGrey: {
      backgroundColor: _colors.default.SOFT_PEACH_GREY
    },
    backgroundColorVodkaViolet: {
      backgroundColor: _colors.default.VODKA_VIOLET
    },
    backgroundColorCrayolaPeriwinkl: {
      backgroundColor: _colors.default.CRAYOLA_PERIWINKLE
    },
    backgroundColorMaximumBluePurple: {
      backgroundColor: _colors.default.MAXIMUM_BLUE_PURPLE
    },
    backgroundColorQuickSilver: {
      backgroundColor: _colors.default.QUICK_SILVER
    },
    backgroundColorCornflowerBlue: {
      backgroundColor: _colors.default.CORNFLOWER_BLUE
    },
    backgroundCarouselBlue: {
      backgroundColor: _colors.default.CAROUSEL_BLUE
    },
    backgroundColorBlueKoi: {
      backgroundColor: _colors.default.BLUE_KOI
    },
    backgroundColorChiliPepper: {
      backgroundColor: _colors.default.CHILI_PEPPER
    },
    fontWeight500: {
      fontWeight: '500'
    },
    fontSize8: {
      fontSize: _constants.default.Width8
    },
    fontSize9: {
      fontSize: _constants.default.Width9
    },
    fontSize10: {
      fontSize: _constants.default.Width10
    },
    fontSize11: {
      fontSize: _constants.default.Width11
    },
    fontSize12: {
      fontSize: _constants.default.Width12
    },
    fontSize14: {
      fontSize: _constants.default.Width14
    },
    fontSize16: {
      fontSize: _constants.default.Width16
    },
    fontSize18: {
      fontSize: _constants.default.Width18
    },
    fontSize20: {
      fontSize: _constants.default.Width20
    },
    fontSize22: {
      fontSize: _constants.default.Width22
    },
    fontSize24: {
      fontSize: _constants.default.Width24
    },
    fontSize32: {
      fontSize: _constants.default.Width32
    },
    lineHeight12: {
      lineHeight: _constants.default.Width12
    },
    lineHeight14: {
      lineHeight: _constants.default.Width14
    },
    lineHeight15: {
      lineHeight: _constants.default.Width15
    },
    lineHeight17: {
      lineHeight: _constants.default.Width17
    },
    lineHeight18: {
      lineHeight: _constants.default.Width18
    },
    lineHeight19: {
      lineHeight: _constants.default.Width19
    },
    lineHeight20: {
      lineHeight: _constants.default.Width20
    },
    lineHeight21: {
      lineHeight: _constants.default.Width21
    },
    lineHeight22: {
      lineHeight: _constants.default.Width22
    },
    lineHeight23: {
      lineHeight: _constants.default.Width23
    },
    lineHeight24: {
      lineHeight: _constants.default.Width24
    },
    lineHeight25: {
      lineHeight: _constants.default.Width25
    },
    lineHeight26: {
      lineHeight: _constants.default.Width26
    },
    lineHeight29: {
      lineHeight: _constants.default.Width29
    },
    lineHeight30: {
      lineHeight: _constants.default.Width30
    },
    lineheight32: {
      lineHeight: _constants.default.Width32
    },
    lineHeight48: {
      lineHeight: _constants.default.Width48
    },
    borderWidth4: {
      borderWidth: _reactNative.StyleSheet.hairlineWidth * 4
    },
    borderWidth3: {
      borderWidth: _reactNative.StyleSheet.hairlineWidth * 3
    },
    borderWidth2: {
      borderWidth: _reactNative.StyleSheet.hairlineWidth * 2
    },
    borderWidth1: {
      borderWidth: _reactNative.StyleSheet.hairlineWidth * 1
    },
    borderWidth0: {
      borderWidth: _reactNative.StyleSheet.hairlineWidth * 0
    },
    borderDash: {
      gap: 7,
      borderStyle: 'dashed'
    },
    dottedBorder: {
      borderStyle: 'dotted'
    },
    solidBorder: {
      borderStyle: 'solid'
    },
    borderBottomWidth1: {
      borderBottomWidth: _constants.default.Width1
    },
    borderBottomWidth2: {
      borderBottomWidth: _constants.default.Width2
    },
    borderRightWidth1: {
      borderRightWidth: _constants.default.Width1
    },
    borderTopWidth1: {
      borderTopWidth: _reactNative.StyleSheet.hairlineWidth * 1
    },
    borderTopWidth2: {
      borderTopWidth: _reactNative.StyleSheet.hairlineWidth * 2
    },
    borderTopWidth3: {
      borderTopWidth: _reactNative.StyleSheet.hairlineWidth * 3
    },
    borderLeftWidth1: {
      borderLeftWidth: _constants.default.Width1
    },
    borderLeftWidth2: {
      borderLeftWidth: _constants.default.Width2
    },
    borderLeftWidth3: {
      borderLeftWidth: _constants.default.Width3
    },
    borderRightWidth3: {
      borderRightWidth: _constants.default.Width3
    },
    borderBottomWidth6: {
      borderBottomWidth: _constants.default.Width6
    },
    borderColorPrimary: {
      borderColor: _colors.default.PRIMARY_COLOR
    },
    borderColorGeyser: {
      borderColor: _colors.default.GEYSER_GREY
    },
    borderColorQuickSilver: {
      borderColor: _colors.default.QUICK_SILVER
    },
    borderColorButton: {
      borderColor: _colors.default.BUTTON_COLOR
    },
    borderColorTransparent: {
      borderColor: 'transparent'
    },
    borderLeftColorTransparent: {
      borderLeftColor: 'transparent'
    },
    borderRightColorTransparent: {
      borderRightColor: 'transparent'
    },
    borderBottomColorGrey: {
      borderBottomColor: _colors.default.GREY
    },
    borderBottomColorPrimary: {
      borderBottomColor: _colors.default.PRIMARY_COLOR
    },
    borderBottomColorRaisinBlack: {
      borderBottomColor: _colors.default.RAISIN_BLACK
    },
    borderLeftColorRed: {
      borderLeftColor: _colors.default.WARNING_TEXT_RED
    },
    borderLeftColorErrRed: {
      borderLeftColor: _colors.default.ERR_RED
    },
    borderLeftColorGreen: {
      borderLeftColor: _colors.default.WARNING_TEXT_GREEN
    },
    borderLeftColorSuccessGreen: {
      borderLeftColor: _colors.default.SUCCESS_GREEN
    },
    borderLeftColorPrimary: {
      borderLeftColor: _colors.default.PRIMARY_COLOR
    },
    borderLeftColorSoftPeachGrey: {
      borderLeftColor: _colors.default.SOFT_PEACH_GREY
    },
    borderBottomColorBrightGrey: {
      borderBottomColor: _colors.default.BRIGHT_GRAY
    },
    borderBottomColorLightGrey: {
      borderBottomColor: _colors.default.LIGHT_GREY
    },
    borderBottomColorSoftPeachGrey: {
      borderBottomColor: _colors.default.SOFT_PEACH_GREY
    },
    borderColorBrightGrey: {
      borderColor: _colors.default.BRIGHT_GRAY
    },
    borderColorDarkerishGrey: {
      borderColor: _colors.default.DARKERISH_GREY
    },
    borderColorPaleGrey: {
      borderColor: _colors.default.PALE_GRAY
    },
    borderColorBlack: {
      borderColor: _colors.default.BLACK
    },
    borderColorBlackTheme: {
      borderColor: _colors.default.THEME_BLACK
    },
    borderColorGrey77: {
      borderColor: _colors.default.GREY_77
    },
    borderColorSuccessGreen: {
      borderColor: _colors.default.SUCCESS_GREEN
    },
    borderColorLavenderLightBlue: {
      borderColor: _colors.default.LAVENDER_LIGHT_BLUE
    },
    borderColorLiteRed: {
      borderColor: _colors.default.LITE_RED
    },
    borderColorRed: {
      borderColor: _colors.default.RED
    },
    borderColorErrorRed: {
      borderColor: _colors.default.ERR_RED
    },
    borderColorWhite: {
      borderColor: _colors.default.WHITE
    },
    borderColorGreyWhite: {
      borderColor: _colors.default.GREY_WHITE
    },
    borderColorLustRed: {
      borderColor: _colors.default.LUST_RED
    },
    borderColorSecondary: {
      borderColor: _colors.default.SECONDARY_COLOR
    },
    borderColorGhostWhite: {
      borderColor: _colors.default.GHOST_WHITE
    },
    borderColorGreyishWhite: {
      borderColor: _colors.default.GREYISH_WHITE
    },
    borderColorSoftPeachGrey: {
      borderColor: _colors.default.SOFT_PEACH_GREY
    },
    borderColorLiteLightGreyish: {
      borderColor: _colors.default.LITE_LIGHT_GREYISH
    },
    borderColorLiteDarkGreyish: {
      borderColor: _colors.default.LITE_DARK_GREYISH
    },
    letterSpacingNormal: {
      letterSpacing: 0.2
    },
    letterSpacingHalf: {
      letterSpacing: 0.5
    },
    letterSpacing: {
      letterSpacing: 1
    },
    colorPrimary: {
      color: _colors.default.PRIMARY_COLOR
    },
    colorSilverFoil: {
      color: _colors.default.SILVER_FOIL
    },
    colorRed: {
      color: _colors.default.RED
    },
    colorErrorRed: {
      color: _colors.default.ERR_RED
    },
    colorDarkerGrey: {
      color: _colors.default.DARKER_GREY
    },
    colorLinkBlue: {
      color: _colors.default.LINK_BLUE
    },
    colorWhite: {
      color: _colors.default.WHITE
    },
    colorGreen: {
      color: _colors.default.GREEN
    },
    colorFerrariRed: {
      color: _colors.default.FERRARI_RED
    },
    colorLiteGrey: {
      color: _colors.default.LITE_GREY
    },
    colorGoldFoil: {
      color: _colors.default.GOLD_FOIL
    },
    colorFoilGreen: {
      color: _colors.default.FOIL_GREEN
    },
    colorGreyWhite: {
      color: _colors.default.GREY_WHITE
    },
    colorBlack: {
      color: _colors.default.BLACK
    },
    colorBlackTheme: {
      color: _colors.default.THEME_BLACK
    },
    colorLightishBlack: {
      color: _colors.default.LIGHTISH_BLACK
    },
    colorLightBlack: {
      color: _colors.default.LIGHT_BLACK
    },
    colorRaisinBlack: {
      color: _colors.default.RAISIN_BLACK
    },
    colorOuterSpace: {
      color: _colors.default.OUTER_SPACE
    },
    colorFadedBlack: {
      color: _colors.default.FADED_BLACK
    },
    colorLightSilver: {
      color: _colors.default.LIGHT_SILVER
    },
    colorSpanishGrey: {
      color: _colors.default.SPANISH_GREY
    },
    colorSmokeyGrey: {
      color: _colors.default.SMOKEY_GREY
    },
    colorArgent: {
      color: _colors.default.ARGENT
    },
    colorUltraMarineBlue: {
      color: _colors.default.ULTRAMARINE_BLUE
    },
    colorCrayolaGreen: {
      color: _colors.default.CRAYOLA_GREEN
    },
    colorAquaGreen: {
      color: _colors.default.AQUA_GREEN
    },
    colorPastleGreen: {
      color: _colors.default.PASTLE_GREEN
    },
    colorSuccessGreen: {
      color: _colors.default.SUCCESS_GREEN
    },
    colorDavysGrey: {
      color: _colors.default.DAVYS_GREY
    },
    colorGunSmokeGrey: {
      color: _colors.default.GUN_SMOKE_GREY
    },
    colorBlackishLight: {
      color: _colors.default.BLACKISH_LIGHT
    },
    colorSecondaryGrey: {
      color: _colors.default.SECONDARY_GREY
    },
    colorNightBlack: {
      color: _colors.default.NIGHT_BLACK
    },
    colorLiteLightGrey: {
      color: _colors.default.LITE_LIGHT_GREY
    },
    colorGeyserGrey: {
      color: _colors.default.GEYSER_GREY
    },
    colorCarbonGrey: {
      color: _colors.default.CARBON_GREY
    },
    colorQuartzBlack: {
      color: _colors.default.QUARTZ
    },
    colorDarkQuartz: {
      color: _colors.default.DARK_QUARTZ
    },
    colorSilverFoil: {
      color: _colors.default.SILVER_FOIL
    },
    colorPrimary: {
      color: _colors.default.PRIMARY_COLOR
    },
    colorButton: {
      color: _colors.default.BUTTON_COLOR
    },
    colorSecondary: {
      color: _colors.default.SECONDARY_COLOR
    },
    colorBlackOvile: {
      color: _colors.default.BLACK_OLIVE
    },
    colorEgyptianBlue: {
      color: _colors.default.EGYPTIAN_BLUE
    },
    colorSonicSilver: {
      color: _colors.default.SONIC_SILVER
    },
    colorOliveBlack: {
      color: _colors.default.OLIVE_BLACK
    },
    colorMediumSpringGreen: {
      color: _colors.default.MEDIUM_SPRING_GREEN
    },
    colorStatusGreen: {
      color: _colors.default.STATUS_GREEN
    },
    colorGhostWhite: {
      color: _colors.default.GHOST_WHITE
    },
    colorMediumSlateBlue: {
      color: _colors.default.MEDIUM_SLATE_BLUE
    },
    colorDarkGrey: {
      color: _colors.default.DARK_GREY
    },
    colorTaupeGray: {
      color: _colors.default.TAUPE_GRAY
    },
    colorGraniteGray: {
      color: _colors.default.GRANITE_GRAY
    },
    colorTrout: {
      color: _colors.default.TROUT
    },
    colorEucalyptus: {
      color: _colors.default.EUCALYPTUS
    },
    colorFireOpal: {
      color: _colors.default.FIRE_OPAL
    },
    colorJuneBud: {
      color: _colors.default.JUNE_BUD
    },
    colorAliceBlue: {
      color: _colors.default.ALICE_BLUE
    },
    colorCornflowerBlue: {
      color: _colors.default.CORNFLOWER_BLUE
    },
    colorBlue: {
      color: _colors.default.BLUE
    },
    colorCorpusTextErr: {
      color: _colors.default.CORPUS_TEXT_ERR
    },
    colorOceanDarkBlue: {
      color: _colors.default.OCEAN_DARK_BLUE
    },
    colorAlertOrange: {
      color: _colors.default.ALERT_ORANGE
    },
    colorVividBlue: {
      color: _colors.default.VIVID_BLUE
    },
    backgroundColorViolet: {
      backgroundColor: _colors.default.VIOLET
    },
    backgroundColorElectricViolet: {
      backgroundColor: _colors.default.ELECTRIC_VIOLET
    },
    backgroundColorElectricVioletLite: {
      backgroundColor: _colors.default.ELECTRIC_VIOLET_LITE
    },
    backgroundColorBlur: {
      backgroundColor: _colors.default.BLUR
    },
    backgroundColorHaiti: {
      backgroundColor: _colors.default.HAITI
    },
    backgroundColorBlack: {
      backgroundColor: _colors.default.BLACK
    },
    backgroundColorDarkerishGrey: {
      backgroundColor: _colors.default.DARKERISH_GREY
    },
    backgroundColorRaisinBlack: {
      backgroundColor: _colors.default.RAISIN_BLACK
    },
    backgroundColorTopaz: {
      backgroundColor: _colors.default.TOPAZ
    },
    backgroundColorBitterSweet: {
      backgroundColor: _colors.default.BITTERSWEET
    },
    backgroundColorCyanGreen: {
      backgroundColor: _colors.default.CYAN_GREEN
    },
    backgroundColorLiteBlue: {
      backgroundColor: _colors.default.LITE_BLUE
    },
    backgroundColorUfoGreen: {
      backgroundColor: _colors.default.UFO_GREEN
    },
    backgroundColorSuccessGreen: {
      backgroundColor: _colors.default.SUCCESS_GREEN
    },
    margin6: {
      margin: _constants.default.Width6
    },
    margin8: {
      margin: _constants.default.Width8
    },
    margin16: {
      margin: _constants.default.Width16
    },
    margin20: {
      margin: _constants.default.Width20
    },
    marginBottomMinus4: {
      marginBottom: -_constants.default.Width4
    },
    marginBottomMinus5: {
      marginBottom: -_constants.default.Width5
    },
    marginBottomMinus6: {
      marginBottom: -_constants.default.Width6
    },
    marginBottomMinus8: {
      marginBottom: -_constants.default.Width8
    },
    marginBottomMinus10: {
      marginBottom: -_constants.default.Width10
    },
    marginRightMinus4: {
      marginRight: -_constants.default.Width4
    },
    marginRightMinus10: {
      marginRight: -_constants.default.Width10
    },
    marginLeftMinus10: {
      marginLeft: -_constants.default.Width10
    },
    marginTopMinus2: {
      marginTop: -_constants.default.Width2
    },
    marginTopMinus4: {
      marginTop: -_constants.default.Width4
    },
    marginTopMinus5: {
      marginTop: -_constants.default.Width5
    },
    marginTopMinus6: {
      marginTop: -_constants.default.Width6
    },
    marginTopMinus8: {
      marginTop: -_constants.default.Width8
    },
    marginTopMinus10: {
      marginTop: -_constants.default.Width10
    },
    marginTopMinus12: {
      marginTop: -_constants.default.Width12
    },
    marginTopMinus16: {
      marginTop: -_constants.default.Width16
    },
    marginTopMinus14: {
      marginTop: -_constants.default.Width14
    },
    marginTopMinus20: {
      marginTop: -_constants.default.Width20
    },
    marginTopMinus24: {
      marginTop: -_constants.default.Width24
    },
    marginTopMinus36: {
      marginTop: -_constants.default.Width36
    },
    marginTopMinus40: {
      marginTop: -_constants.default.Width40
    },
    marginTopMinus56: {
      marginTop: -_constants.default.Width56
    },
    marginTopMinus89: {
      marginTop: -_constants.default.Width89
    },
    marginTopMinus96: {
      marginTop: -_constants.default.Width96
    },
    marginTopMinus120: {
      marginTop: -_constants.default.Width120
    },
    marginTopMinus150: {
      marginTop: -_constants.default.Width150
    },
    marginTopMinus175: {
      marginTop: -_constants.default.Width175
    },
    marginTop2: {
      marginTop: _constants.default.Width2
    },
    marginTop4: {
      marginTop: _constants.default.Width4
    },
    marginTop5: {
      marginTop: _constants.default.Width5
    },
    marginTop6: {
      marginTop: _constants.default.Width6
    },
    marginTop7: {
      marginTop: _constants.default.Width7
    },
    marginTop8: {
      marginTop: _constants.default.Width8
    },
    marginTop10: {
      marginTop: _constants.default.Width10
    },
    marginTop11: {
      marginTop: _constants.default.Width11
    },
    marginTop12: {
      marginTop: _constants.default.Width12
    },
    marginTop14: {
      marginTop: _constants.default.Width14
    },
    marginTop16: {
      marginTop: _constants.default.Width16
    },
    marginTop18: {
      marginTop: _constants.default.Width18
    },
    marginTop20: {
      marginTop: _constants.default.Width20
    },
    marginTop22: {
      marginTop: _constants.default.Width22
    },
    marginTop24: {
      marginTop: _constants.default.Width24
    },
    marginTop27: {
      marginTop: _constants.default.Width27
    },
    marginTop28: {
      marginTop: _constants.default.Width28
    },
    marginTop30: {
      marginTop: _constants.default.Width30
    },
    marginTop32: {
      marginTop: _constants.default.Width32
    },
    marginTop39: {
      marginTop: _constants.default.Width39
    },
    marginTop40: {
      marginTop: _constants.default.Width40
    },
    marginTop42: {
      marginTop: _constants.default.Width42
    },
    marginTop48: {
      marginTop: _constants.default.Width48
    },
    marginTop56: {
      marginTop: _constants.default.Width56
    },
    marginTop62: {
      marginTop: _constants.default.Width62
    },
    marginTop64: {
      marginTop: _constants.default.Width64
    },
    marginTop70: {
      marginTop: _constants.default.Width70
    },
    marginTop71: {
      marginTop: _constants.default.Width71
    },
    marginTop80: {
      marginTop: _constants.default.Width80
    },
    marginTop90: {
      marginTop: _constants.default.Width90
    },
    marginTop100: {
      marginTop: _constants.default.Width100
    },
    marginTop104: {
      marginTop: _constants.default.Width104
    },
    marginTop136: {
      marginTop: _constants.default.Width136
    },
    marginVerticalMinusHalf: {
      marginVertical: -_constants.default.Width1 * 0.5
    },
    marginVerticalMinus1: {
      marginVertical: -_constants.default.Width1
    },
    marginVerticalMinus2: {
      marginVertical: -_constants.default.Width2
    },
    marginVertical8: {
      marginVertical: _constants.default.Width8
    },
    marginVertical16: {
      marginVertical: _constants.default.Width16
    },
    marginVertical24: {
      marginVertical: _constants.default.Width24
    },
    marginHorizontal0: {
      marginHorizontal: 0
    },
    marginHorizontal10: {
      marginHorizontal: _constants.default.Width10
    },
    marginHorizontal16: {
      marginHorizontal: _constants.default.Width16
    },
    marginHorizontal20: {
      marginHorizontal: _constants.default.Width20
    },
    marginBottom2: {
      marginBottom: _constants.default.Width2
    },
    marginBottom4: {
      marginBottom: _constants.default.Width4
    },
    marginBottom8: {
      marginBottom: _constants.default.Width8
    },
    marginBottom10: {
      marginBottom: _constants.default.Width10
    },
    marginBottom12: {
      marginBottom: _constants.default.Width12
    },
    marginBottom14: {
      marginBottom: _constants.default.Width14
    },
    marginBottom16: {
      marginBottom: _constants.default.Width16
    },
    marginBottom18: {
      marginBottom: _constants.default.Width18
    },
    marginBottom20: {
      marginBottom: _constants.default.Width20
    },
    marginBottom24: {
      marginBottom: _constants.default.Width24
    },
    marginBottom29: {
      marginBottom: _constants.default.Width29
    },
    marginBottom30: {
      marginBottom: _constants.default.Width30
    },
    marginBottom32: {
      marginBottom: _constants.default.Width32
    },
    marginBottom34: {
      marginBottom: _constants.default.Width34
    },
    marginBottom38: {
      marginBottom: _constants.default.Width38
    },
    marginBottom40: {
      marginBottom: _constants.default.Width40
    },
    marginBottom42: {
      marginBottom: _constants.default.Width45
    },
    marginBottom45: {
      marginBottom: _constants.default.Width45
    },
    marginBottom56: {
      marginBottom: _constants.default.Width56
    },
    marginBottom66: {
      marginBottom: _constants.default.Width66
    },
    marginBottom70: {
      marginBottom: _constants.default.Width70
    },
    marginBottom73: {
      marginBottom: _constants.default.Width73
    },
    marginBottom80: {
      marginBottom: _constants.default.Width80
    },
    marginBottom96: {
      marginBottom: _constants.default.Width96
    },
    marginBottom110: {
      marginBottom: _constants.default.Width110
    },
    marginBottom120: {
      marginBottom: _constants.default.Width120
    },
    marginBottom147: {
      marginBottom: _constants.default.Width147
    },
    marginLeft1: {
      marginLeft: _constants.default.Width1
    },
    marginLeft2: {
      marginLeft: _constants.default.Width2
    },
    marginLeft4: {
      marginLeft: _constants.default.Width4
    },
    marginLeft5: {
      marginLeft: _constants.default.Width5
    },
    marginLeft6: {
      marginLeft: _constants.default.Width6
    },
    marginLeft8: {
      marginLeft: _constants.default.Width8
    },
    marginLeft10: {
      marginLeft: _constants.default.Width10
    },
    marginLeft11: {
      marginLeft: _constants.default.Width11
    },
    marginLeft12: {
      marginLeft: _constants.default.Width12
    },
    marginLeft14: {
      marginLeft: _constants.default.Width14
    },
    marginLeft16: {
      marginLeft: _constants.default.Width16
    },
    marginLeft20: {
      marginLeft: _constants.default.Width20
    },
    marginLeft22: {
      marginLeft: _constants.default.Width22
    },
    marginLeft24: {
      marginLeft: _constants.default.Width24
    },
    marginLeft26: {
      marginLeft: _constants.default.Width26
    },
    marginLeft27: {
      marginLeft: _constants.default.Width27
    },
    marginLeft30: {
      marginLeft: _constants.default.Width30
    },
    marginLeft40: {
      marginLeft: _constants.default.Width40
    },
    marginRight2: {
      marginRight: _constants.default.Width2
    },
    marginRight4: {
      marginRight: _constants.default.Width4
    },
    marginRight5: {
      marginRight: _constants.default.Width5
    },
    marginRight6: {
      marginRight: _constants.default.Width6
    },
    marginRight8: {
      marginRight: _constants.default.Width8
    },
    marginRight10: {
      marginRight: _constants.default.Width10
    },
    marginRight11: {
      marginRight: _constants.default.Width11
    },
    marginRight12: {
      marginRight: _constants.default.Width12
    },
    marginRight14: {
      marginRight: _constants.default.Width14
    },
    marginRight16: {
      marginRight: _constants.default.Width16
    },
    marginRight20: {
      marginRight: _constants.default.Width20
    },
    marginRight24: {
      marginRight: _constants.default.Width24
    },
    marginRight30: {
      marginRight: _constants.default.Width30
    },
    marginRight32: {
      marginRight: _constants.default.Width32
    },
    marginRight40: {
      marginRight: _constants.default.Width40
    },
    paddingRight20: {
      paddingRight: _constants.default.Width20
    },
    paddingRight40: {
      paddingRight: _constants.default.Width40
    },
    paddingRight46: {
      paddingRight: _constants.default.Width46
    },
    paddingRight60: {
      paddingRight: _constants.default.Width60
    },
    paddingRight108: {
      paddingRight: _constants.default.Width108
    },
    paddingRight123: {
      paddingRight: _constants.default.Width123
    },
    paddingRight185: {
      paddingRight: _constants.default.Width185
    },
    paddingRight230: {
      paddingRight: _constants.default.Width230
    },
    paddingBottom4: {
      paddingBottom: _constants.default.Width4
    },
    paddingBottom8: {
      paddingBottom: _constants.default.Width8
    },
    paddingBottom12: {
      paddingBottom: _constants.default.Width12
    },
    paddingBottom16: {
      paddingBottom: _constants.default.Width16
    },
    paddingBottom18: {
      paddingBottom: _constants.default.Width18
    },
    paddingBottom20: {
      paddingBottom: _constants.default.Width20
    },
    paddingBottom24: {
      paddingBottom: _constants.default.Width24
    },
    paddingBottom32: {
      paddingBottom: _constants.default.Width32
    },
    paddingBottom46: {
      paddingBottom: _constants.default.Width46
    },
    paddingBottom48: {
      paddingBottom: _constants.default.Width48
    },
    paddingBottom64: {
      paddingBottom: _constants.default.Width64
    },
    paddingBottom66: {
      paddingBottom: _constants.default.Width66
    },
    paddingBottom76: {
      paddingBottom: _constants.default.Width76
    },
    paddingBottom80: {
      paddingBottom: _constants.default.Width80
    },
    paddingBottom96: {
      paddingBottom: _constants.default.Width96
    },
    paddingBottom100: {
      paddingBottom: _constants.default.Width100
    },
    paddingBottom124: {
      paddingBottom: _constants.default.Width124
    },
    paddingBottom153: {
      paddingBottom: _constants.default.Width153
    },
    paddingBottom230: {
      paddingBottom: _constants.default.Width230
    },
    paddingTop2: {
      paddingTop: _constants.default.Width2
    },
    paddingTop4: {
      paddingTop: _constants.default.Width4
    },
    paddingTop8: {
      paddingTop: _constants.default.Width8
    },
    paddingTop10: {
      paddingTop: _constants.default.Width10
    },
    paddingTop12: {
      paddingTop: _constants.default.Width12
    },
    paddingTop14: {
      paddingTop: _constants.default.Width14
    },
    paddingTop16: {
      paddingTop: _constants.default.Width16
    },
    paddingTop17: {
      paddingTop: _constants.default.Width17
    },
    paddingTop18: {
      paddingTop: _constants.default.Width18
    },
    paddingTop20: {
      paddingTop: _constants.default.Width20
    },
    paddingTop24: {
      paddingTop: _constants.default.Width24
    },
    paddingTop31: {
      paddingTop: _constants.default.Width31
    },
    paddingTop32: {
      paddingTop: _constants.default.Width32
    },
    paddingTop36: {
      paddingTop: _constants.default.Width36
    },
    paddingTop46: {
      paddingTop: _constants.default.Width46
    },
    paddingTop50: {
      paddingTop: _constants.default.Width50
    },
    paddingTop56: {
      paddingTop: _constants.default.Width56
    },
    paddingTop64: {
      paddingTop: _constants.default.Width64
    },
    paddingTop76: {
      paddingTop: _constants.default.Width76
    },
    paddingTop100: {
      paddingTop: _constants.default.Width100
    },
    paddingTop138: {
      paddingTop: _constants.default.Width138
    },
    paddingTop140: {
      paddingTop: _constants.default.Width140
    },
    paddingTop156: {
      paddingTop: _constants.default.Width156
    },
    paddingTop182: {
      paddingTop: _constants.default.Width182
    },
    paddingLeft2: {
      paddingLeft: _constants.default.Width2
    },
    paddingLeft6: {
      paddingLeft: _constants.default.Width6
    },
    paddingLeft7: {
      paddingLeft: _constants.default.Width7
    },
    paddingLeft9: {
      paddingLeft: _constants.default.Width9
    },
    paddingLeft10: {
      paddingLeft: _constants.default.Width10
    },
    paddingLeft19: {
      paddingLeft: _constants.default.Width19
    },
    paddingLeft31: {
      paddingLeft: _constants.default.Width31
    },
    paddingLeft34: {
      paddingLeft: _constants.default.Width34
    },
    paddingLeft36: {
      paddingLeft: _constants.default.Width36
    },
    paddingLeft258: {
      paddingLeft: _constants.default.Width258
    },
    heightWidth4: {
      width: _constants.default.Width4,
      height: _constants.default.Width4
    },
    heightWidth5: {
      width: _constants.default.Width5,
      height: _constants.default.Width5
    },
    heightWidth6: {
      width: _constants.default.Width6,
      height: _constants.default.Width6
    },
    heightWidth8: {
      width: _constants.default.Width8,
      height: _constants.default.Width8
    },
    heightWidth10: {
      width: _constants.default.Width10,
      height: _constants.default.Width10
    },
    heightWidth12: {
      width: _constants.default.Width12,
      height: _constants.default.Width12
    },
    heightWidth14: {
      width: _constants.default.Width14,
      height: _constants.default.Width14
    },
    heightWidth15: {
      width: _constants.default.Width15,
      height: _constants.default.Width15
    },
    heightWidth16: {
      width: _constants.default.Width16,
      height: _constants.default.Width16
    },
    heightWidth18: {
      width: _constants.default.Width18,
      height: _constants.default.Width18
    },
    heightWidth20: {
      width: _constants.default.Width20,
      height: _constants.default.Width20
    },
    heightWidth22: {
      width: _constants.default.Width22,
      height: _constants.default.Width22
    },
    heightWidth24: {
      width: _constants.default.Width24,
      height: _constants.default.Width24
    },
    heightWidth26: {
      width: _constants.default.Width26,
      height: _constants.default.Width26
    },
    heightWidth28: {
      width: _constants.default.Width28,
      height: _constants.default.Width28
    },
    heightWidth32: {
      width: _constants.default.Width32,
      height: _constants.default.Width32
    },
    heightWidth36: {
      width: _constants.default.Width36,
      height: _constants.default.Width36
    },
    heightWidth40: {
      width: _constants.default.Width40,
      height: _constants.default.Width40
    },
    heightWidth44: {
      width: _constants.default.Width44,
      height: _constants.default.Width44
    },
    heightWidth48: {
      width: _constants.default.Width48,
      height: _constants.default.Width48
    },
    height52Width48: {
      width: _constants.default.Width48,
      height: _constants.default.Width52
    },
    heightWidth56: {
      width: _constants.default.Width56,
      height: _constants.default.Width56
    },
    heightWidth60: {
      width: _constants.default.Width60,
      height: _constants.default.Width60
    },
    heightWidth64: {
      width: _constants.default.Width64,
      height: _constants.default.Width64
    },
    heightWidth69: {
      width: _constants.default.Width69,
      height: _constants.default.Width69
    },
    heightWidth72: {
      width: _constants.default.Width72,
      height: _constants.default.Width72
    },
    heightWidth85: {
      width: _constants.default.Width85,
      height: _constants.default.Width85
    },
    heightWidth88: {
      width: _constants.default.Width88,
      height: _constants.default.Width88
    },
    heightWidth98: {
      width: _constants.default.Width98,
      height: _constants.default.Width98
    },
    heightWidth100: {
      width: _constants.default.Width100,
      height: _constants.default.Width100
    },
    heightWidth102: {
      width: _constants.default.Width102,
      height: _constants.default.Width102
    },
    heightWidth104: {
      width: _constants.default.Width104,
      height: _constants.default.Width104
    },
    heightWidth116: {
      width: _constants.default.Width116,
      height: _constants.default.Width116
    },
    heightWidth124: {
      width: _constants.default.Width124,
      height: _constants.default.Width124
    },
    heightWidth141: {
      width: _constants.default.Width141,
      height: _constants.default.Width141
    },
    heightWidth180: {
      width: _constants.default.Width180,
      height: _constants.default.Width180
    },
    heightWidth218: {
      width: _constants.default.Width218,
      height: _constants.default.Width218
    },
    heightWidth290: {
      width: _constants.default.Width290,
      height: _constants.default.Width290
    },
    hitSlop5: {
      top: _constants.default.Width5,
      bottom: _constants.default.Width5,
      left: _constants.default.Width5,
      right: _constants.default.Width5
    },
    hitSlopVertical5: {
      top: _constants.default.Width5,
      bottom: _constants.default.Width5,
      left: 0,
      right: 0
    },
    width: {
      width: _constants.default.Width
    },
    width0: {
      width: _constants.default.Width0
    },
    width2: {
      width: _constants.default.Width2
    },
    width6: {
      width: _constants.default.Width6
    },
    width8: {
      width: _constants.default.Width8
    },
    width10: {
      width: _constants.default.Width10
    },
    width12: {
      width: _constants.default.Width12
    },
    width16: {
      width: _constants.default.Width16
    },
    width18: {
      width: _constants.default.Width18
    },
    width20: {
      width: _constants.default.Width20
    },
    width24: {
      width: _constants.default.Width24
    },
    width70: {
      width: _constants.default.Width70
    },
    Width75: {
      width: _constants.default.Width75
    },
    width95: {
      width: _constants.default.Width95
    },
    Width113: {
      width: _constants.default.Width113
    },
    width115: {
      width: _constants.default.Width115
    },
    width120: {
      width: _constants.default.Width120
    },
    Width153: {
      width: _constants.default.Width153
    },
    Width155: {
      width: _constants.default.Width155
    },
    Width175: {
      width: _constants.default.Width175
    },
    width180: {
      width: _constants.default.Width180
    },
    width188: {
      width: _constants.default.Width188
    },
    Width191: {
      width: _constants.default.Width191
    },
    width194: {
      width: _constants.default.Width194
    },
    width196: {
      width: _constants.default.Width196
    },
    Width28: {
      width: _constants.default.Width28
    },
    Width32: {
      width: _constants.default.Width32
    },
    Width35: {
      width: _constants.default.Width35
    },
    Width37: {
      width: _constants.default.Width37
    },
    Width40: {
      width: _constants.default.Width40
    },
    Width44: {
      width: _constants.default.Width44
    },
    Width48: {
      width: _constants.default.Width48
    },
    Width52: {
      width: _constants.default.Width52
    },
    Width54: {
      width: _constants.default.Width54
    },
    Width56: {
      width: _constants.default.Width56
    },
    Width59: {
      width: _constants.default.Width59
    },
    Width60: {
      width: _constants.default.Width60
    },
    Width62: {
      width: _constants.default.Width62
    },
    Width65: {
      width: _constants.default.Width65
    },
    Width68: {
      width: _constants.default.Width68
    },
    Width72: {
      width: _constants.default.Width72
    },
    Width78: {
      width: _constants.default.Width78
    },
    Width80: {
      width: _constants.default.Width80
    },
    Width84: {
      width: _constants.default.Width84
    },
    Width89: {
      width: _constants.default.Width89
    },
    Width90: {
      width: _constants.default.Width90
    },
    Width93: {
      width: _constants.default.Width93
    },
    width94: {
      width: _constants.default.Width94
    },
    Width98: {
      width: _constants.default.Width98
    },
    Width100: {
      width: _constants.default.Width100
    },
    Width102: {
      width: _constants.default.Width102
    },
    Width104: {
      width: _constants.default.Width104
    },
    Width110: {
      width: _constants.default.Width110
    },
    Width118: {
      width: _constants.default.Width118
    },
    Width130: {
      width: _constants.default.Width130
    },
    Width133: {
      width: _constants.default.Width133
    },
    Width134: {
      width: _constants.default.Width134
    },
    Width132: {
      width: _constants.default.Width132
    },
    Width142: {
      width: _constants.default.Width142
    },
    Width146: {
      width: _constants.default.Width146
    },
    Width148: {
      width: _constants.default.Width148
    },
    Width152: {
      width: _constants.default.Width152
    },
    Width156: {
      width: _constants.default.Width156
    },
    Width160: {
      width: _constants.default.Width160
    },
    Width162: {
      width: _constants.default.Width162
    },
    width210: {
      width: _constants.default.Width210
    },
    width218: {
      width: _constants.default.Width218
    },
    width222: {
      width: _constants.default.Width222
    },
    width225: {
      width: _constants.default.Width225
    },
    width200: {
      width: _constants.default.Width200
    },
    Width230: {
      width: _constants.default.Width230
    },
    Width238: {
      width: _constants.default.Width238
    },
    Width240: {
      width: _constants.default.Width240
    },
    Width243: {
      width: _constants.default.Width243
    },
    Width245: {
      width: _constants.default.Width245
    },
    Width246: {
      width: _constants.default.Width246
    },
    Width249: {
      width: _constants.default.Width249
    },
    width250: {
      width: _constants.default.Width250
    },
    width258: {
      width: _constants.default.Width258
    },
    width267: {
      width: _constants.default.Width267
    },
    width278: {
      width: _constants.default.Width278
    },
    width290: {
      width: _constants.default.Width290
    },
    width280: {
      width: _constants.default.Width280
    },
    width268: {
      width: _constants.default.Width268
    },
    width270: {
      width: _constants.default.Width270
    },
    width296: {
      width: _constants.default.Width296
    },
    Width306: {
      width: _constants.default.Width306
    },
    Width312: {
      width: _constants.default.Width312
    },
    Width316: {
      width: _constants.default.Width316
    },
    Width318: {
      width: _constants.default.Width318
    },
    Width326: {
      width: _constants.default.Width326
    },
    Width328: {
      width: _constants.default.Width328
    },
    width342: {
      width: _constants.default.Width342
    },
    width348: {
      width: _constants.default.Width348
    },
    width336: {
      width: _constants.default.Width336
    },
    width340: {
      width: _constants.default.Width340
    },
    width358: {
      width: _constants.default.Width358
    },
    width370: {
      width: _constants.default.Width370
    },
    width374: {
      width: _constants.default.Width374
    },
    height0: {
      height: _constants.default.Width0
    },
    height1: {
      height: _reactNative.StyleSheet.hairlineWidth * 1
    },
    height2: {
      height: _constants.default.Width2
    },
    height4: {
      height: _constants.default.Width4
    },
    height8: {
      height: _constants.default.Width8
    },
    height10: {
      height: _constants.default.Width10
    },
    height11: {
      height: _constants.default.Width11
    },
    height12: {
      height: _constants.default.Width12
    },
    height13: {
      height: _constants.default.Width13
    },
    height14: {
      height: _constants.default.Width14
    },
    height15: {
      height: _constants.default.Width15
    },
    height17: {
      height: _constants.default.Width17
    },
    height20: {
      height: _constants.default.Width20
    },
    height22: {
      height: _constants.default.Width22
    },
    height24: {
      height: _constants.default.Width24
    },
    height25: {
      height: _constants.default.Width25
    },
    height28: {
      height: _constants.default.Width28
    },
    height30: {
      height: _constants.default.Width30
    },
    height32: {
      height: _constants.default.Width32
    },
    height34: {
      height: _constants.default.Width34
    },
    height36: {
      height: _constants.default.Width36
    },
    height37: {
      height: _constants.default.Width37
    },
    height38: {
      height: _constants.default.Width38
    },
    height40: {
      height: _constants.default.Width40
    },
    height43: {
      height: _constants.default.Width43
    },
    height44: {
      height: _constants.default.Width44
    },
    height48: {
      height: _constants.default.Width48
    },
    height49: {
      height: _constants.default.Width49
    },
    height50: {
      height: _constants.default.Width50
    },
    height52: {
      height: _constants.default.Width52
    },
    height56: {
      height: _constants.default.Width56
    },
    height60: {
      height: _constants.default.Width60
    },
    height62: {
      height: _constants.default.Width62
    },
    height67: {
      height: _constants.default.Width67
    },
    height64: {
      height: _constants.default.Width64
    },
    height70: {
      height: _constants.default.Width70
    },
    height72: {
      height: _constants.default.Width72
    },
    height76: {
      height: _constants.default.Width76
    },
    height80: {
      height: _constants.default.Width80
    },
    height82: {
      height: _constants.default.Width82
    },
    height84: {
      height: _constants.default.Width84
    },
    height95: {
      height: _constants.default.Width95
    },
    height98: {
      height: _constants.default.Width98
    },
    height100: {
      height: _constants.default.Width100
    },
    height104: {
      height: _constants.default.Width104
    },
    height105: {
      height: _constants.default.Width105
    },
    height117: {
      height: _constants.default.Width117
    },
    height120: {
      height: _constants.default.Width120
    },
    height124: {
      height: _constants.default.Width124
    },
    height126: {
      height: _constants.default.Width126
    },
    height128: {
      height: _constants.default.Width128
    },
    height130: {
      height: _constants.default.Width130
    },
    height140: {
      height: _constants.default.Width140
    },
    height144: {
      height: _constants.default.Width144
    },
    height164: {
      height: _constants.default.Width164
    },
    height169: {
      height: _constants.default.Width169
    },
    height141: {
      height: _constants.default.Width141
    },
    height146: {
      height: _constants.default.Width146
    },
    height148: {
      height: _constants.default.Width148
    },
    height152: {
      height: _constants.default.Width152
    },
    height153: {
      height: _constants.default.Width153
    },
    height172: {
      height: _constants.default.Width172
    },
    height173: {
      height: _constants.default.Width173
    },
    height174: {
      height: _constants.default.Width174
    },
    height178: {
      height: _constants.default.Width178
    },
    height186: {
      height: _constants.default.Width186
    },
    height180: {
      height: _constants.default.Width180
    },
    height194: {
      height: _constants.default.Width194
    },
    height200: {
      height: _constants.default.Width200
    },
    height208: {
      height: _constants.default.Width208
    },
    height219: {
      height: _constants.default.Width219
    },
    height226: {
      height: _constants.default.Width226
    },
    height231: {
      height: _constants.default.Width231
    },
    height238: {
      height: _constants.default.Width238
    },
    height240: {
      height: _constants.default.Width240
    },
    height245: {
      height: _constants.default.Width245
    },
    height260: {
      height: _constants.default.Width260
    },
    height278: {
      height: _constants.default.Width278
    },
    height282: {
      height: _constants.default.Width282
    },
    height288: {
      height: _constants.default.Width288
    },
    height290: {
      height: _constants.default.Width290
    },
    height322: {
      height: _constants.default.Width322
    },
    height336: {
      height: _constants.default.Width336
    },
    height346: {
      height: _constants.default.Width346
    },
    height360: {
      height: _constants.default.Width360
    },
    height370: {
      height: _constants.default.Width370
    },
    height428: {
      height: _constants.default.Width428
    },
    height445: {
      height: _constants.default.Width445
    },
    height465: {
      height: _constants.default.Width465
    },
    height488: {
      height: _constants.default.Width488
    },
    height495: {
      height: _constants.default.Width495
    },
    height512: {
      height: _constants.default.Width512
    },
    height582: {
      height: _constants.default.Width582
    },
    heightVertical250: {
      height: _constants.default.Height250
    },
    heightVertical280: {
      height: _constants.default.Height280
    },
    heightVertical290: {
      height: _constants.default.Height290
    },
    opacity0: {
      opacity: _constants.default.opacity0
    },
    opacity12: {
      opacity: _constants.default.opacity12
    },
    opacity24: {
      opacity: _constants.default.opacity24
    },
    opacity48: {
      opacity: _constants.default.opacity48
    },
    opacity50: {
      opacity: _constants.default.opacity50
    },
    opacity60: {
      opacity: _constants.default.opacity60
    },
    opacity64: {
      opacity: _constants.default.opacity64
    },
    opacity75: {
      opacity: _constants.default.opacity75
    },
    opacity80: {
      opacity: _constants.default.opacity80
    },
    opacity85: {
      opacity: _constants.default.opacity85
    },
    opacity90: {
      opacity: _constants.default.opacity90
    },
    paddingHorizontal4: {
      paddingHorizontal: _constants.default.Width4
    },
    paddingHorizontal6: {
      paddingHorizontal: _constants.default.Width6
    },
    paddingHorizontal7: {
      paddingHorizontal: _constants.default.Width7
    },
    paddingHorizontal8: {
      paddingHorizontal: _constants.default.Width8
    },
    paddingHorizontal9: {
      paddingHorizontal: _constants.default.Width9
    },
    paddingHorizontal10: {
      paddingHorizontal: _constants.default.Width10
    },
    paddingHorizontal12: {
      paddingHorizontal: _constants.default.Width12
    },
    paddingHorizontal16: {
      paddingHorizontal: _constants.default.Width16
    },
    paddingHorizontal18: {
      paddingHorizontal: _constants.default.Width18
    },
    paddingHorizontal20: {
      paddingHorizontal: _constants.default.Width20
    },
    paddingHorizontal24: {
      paddingHorizontal: _constants.default.Width24
    },
    paddingHorizontal26: {
      paddingHorizontal: _constants.default.Width26
    },
    paddingHorizontal28: {
      paddingHorizontal: _constants.default.Width28
    },
    paddingHorizontal30: {
      paddingHorizontal: _constants.default.Width30
    },
    paddingHorizontal32: {
      paddingHorizontal: _constants.default.Width32
    },
    paddingHorizontal38: {
      paddingHorizontal: _constants.default.Width38
    },
    paddingHorizontal45: {
      paddingHorizontal: _constants.default.Width45
    },
    paddingHorizontal48: {
      paddingHorizontal: _constants.default.Width48
    },
    paddingHorizontal56: {
      paddingHorizontal: _constants.default.Width56
    },
    paddingHorizontal58: {
      paddingHorizontal: _constants.default.Width58
    },
    paddingHorizontal64: {
      paddingHorizontal: _constants.default.Width64
    },
    paddingHorizontal68: {
      paddingHorizontal: _constants.default.Width68
    },
    paddingHorizontal85: {
      paddingHorizontal: _constants.default.Width85
    },
    paddingHorizontal92: {
      paddingHorizontal: _constants.default.Width92
    },
    paddingHorizontal96: {
      paddingHorizontal: _constants.default.Width96
    },
    paddingHorizontal106: {
      paddingHorizontal: _constants.default.Width106
    },
    paddingHorizontal118: {
      paddingHorizontal: _constants.default.Width118
    },
    paddingLeft4: {
      paddingLeft: _constants.default.Width4
    },
    paddingLeft8: {
      paddingLeft: _constants.default.Width8
    },
    paddingLeft12: {
      paddingLeft: _constants.default.Width12
    },
    paddingLeft13: {
      paddingLeft: _constants.default.Width13
    },
    paddingLeft16: {
      paddingLeft: _constants.default.Width16
    },
    paddingLeft18: {
      paddingLeft: _constants.default.Width18
    },
    paddingLeft22: {
      paddingLeft: _constants.default.Width22
    },
    paddingLeft24: {
      paddingLeft: _constants.default.Width24
    },
    paddingLeft48: {
      paddingLeft: _constants.default.Width48
    },
    paddingLeft49: {
      paddingLeft: _constants.default.Width49
    },
    paddingLeft78: {
      paddingLeft: _constants.default.Width78
    },
    paddingLeft100: {
      paddingLeft: _constants.default.Width100
    },
    paddingLeft242: {
      paddingLeft: _constants.default.Width242
    },
    paddingRight2: {
      paddingRight: _constants.default.Width2
    },
    paddingRight4: {
      paddingRight: _constants.default.Width4
    },
    paddingRight6: {
      paddingRight: _constants.default.Width6
    },
    paddingRight8: {
      paddingRight: _constants.default.Width8
    },
    paddingRight10: {
      paddingRight: _constants.default.Width10
    },
    paddingRight16: {
      paddingRight: _constants.default.Width16
    },
    paddingRight24: {
      paddingRight: _constants.default.Width24
    },
    paddingRight28: {
      paddingRight: _constants.default.Width28
    },
    paddingRight30: {
      paddingRight: _constants.default.Width30
    },
    paddingVertical2: {
      paddingVertical: _constants.default.Width2
    },
    paddingVertical4: {
      paddingVertical: _constants.default.Width4
    },
    paddingVertical5: {
      paddingVertical: _constants.default.Width5
    },
    paddingVertical6: {
      paddingVertical: _constants.default.Width6
    },
    paddingVertical7: {
      paddingVertical: _constants.default.Width7
    },
    paddingVertical8: {
      paddingVertical: _constants.default.Width8
    },
    paddingVertical10: {
      paddingVertical: _constants.default.Width10
    },
    paddingVertical12: {
      paddingVertical: _constants.default.Width12
    },
    paddingVertical14: {
      paddingVertical: _constants.default.Width14
    },
    paddingVertical16: {
      paddingVertical: _constants.default.Width16
    },
    paddingVertical18: {
      paddingVertical: _constants.default.Width18
    },
    paddingVertical19: {
      paddingVertical: _constants.default.Width19
    },
    paddingVertical20: {
      paddingVertical: _constants.default.Width20
    },
    paddingVertical22: {
      paddingVertical: _constants.default.Width22
    },
    paddingVertical24: {
      paddingVertical: _constants.default.Width24
    },
    paddingVertical70: {
      paddingVertical: _constants.default.Width70
    },
    padding0: {
      padding: 0
    },
    padding1: {
      padding: _constants.default.Width1
    },
    padding2: {
      padding: _constants.default.Width2
    },
    padding4: {
      padding: _constants.default.Width4
    },
    padding7: {
      padding: _constants.default.Width7
    },
    padding8: {
      padding: _constants.default.Width8
    },
    padding9: {
      padding: _constants.default.Width9
    },
    padding10: {
      padding: _constants.default.Width10
    },
    padding12: {
      padding: _constants.default.Width12
    },
    padding14: {
      padding: _constants.default.Width14
    },
    padding16: {
      padding: _constants.default.Width16
    },
    padding20: {
      padding: _constants.default.Width20
    },
    padding24: {
      padding: _constants.default.Width24
    },
    paddingBottom2: {
      paddingBottom: _constants.default.Width2
    },
    borderRadius2: {
      borderRadius: _constants.default.Width2
    },
    borderRadius4: {
      borderRadius: _constants.default.Width4
    },
    borderRadius5: {
      borderRadius: _constants.default.Width5
    },
    borderRadius6: {
      borderRadius: _constants.default.Width6
    },
    borderRadius8: {
      borderRadius: _constants.default.Width8
    },
    borderRadius10: {
      borderRadius: _constants.default.Width10
    },
    borderRadius12: {
      borderRadius: _constants.default.Width12
    },
    borderRadius13: {
      borderRadius: _constants.default.Width13
    },
    borderRadius15: {
      borderRadius: _constants.default.Width15
    },
    borderRadius16: {
      borderRadius: _constants.default.Width16
    },
    borderRadius18: {
      borderRadius: _constants.default.Width18
    },
    borderRadius20: {
      borderRadius: _constants.default.Width20
    },
    borderRadius30: {
      borderRadius: _constants.default.Width30
    },
    borderRadius32: {
      borderRadius: _constants.default.Width32
    },
    borderRadius100: {
      borderRadius: _constants.default.Width100
    },
    borderTopLeftRadius16: {
      borderTopLeftRadius: _constants.default.Width16
    },
    borderTopRightRadius16: {
      borderTopRightRadius: _constants.default.Width16
    },
    borderBottomRightRadius16: {
      borderBottomRightRadius: _constants.default.Width16
    },
    borderBottomLeftRadius16: {
      borderBottomLeftRadius: _constants.default.Width16
    },
    borderTopRightRadius8: {
      borderTopRightRadius: _constants.default.Width8
    },
    borderTopLeftRadius8: {
      borderTopLeftRadius: _constants.default.Width8
    },
    borderBottomLeftRadius8: {
      borderBottomLeftRadius: _constants.default.Width8
    },
    borderBottomRightRadius8: {
      borderBottomRightRadius: _constants.default.Width8
    },
    maxWidth65: {
      maxWidth: _constants.default.Width65
    },
    maxWidth114: {
      maxWidth: _constants.default.Width114
    },
    maxHeightFull95: {
      maxHeight: _constants.default.FullHeigt95
    },
    maxHeightFull70: {
      maxHeight: _constants.default.FullHeigt70
    },
    maxHeightFull75: {
      maxHeight: _constants.default.FullHeigt75
    },
    right16: {
      right: _constants.default.Width16
    },
    bottom5: {
      bottom: _constants.default.Width5
    },
    bottom7: {
      bottom: _constants.default.Width7
    },
    bottom8: {
      bottom: _constants.default.Width8
    },
    bottom15: {
      bottom: _constants.default.Width15
    },
    bottom16: {
      bottom: _constants.default.Width16
    },
    bottom30: {
      bottom: _constants.default.Width30
    },
    bottom75: {
      bottom: _constants.default.Width75
    },
    heightOnDeviceHeight256: {
      height: _constants.default.Height * 0.3368421052631579
    },
    marginTopOnHeight110: {
      marginTop: _constants.default.Height * 0.14473684210526316
    },
    right0: {
      right: 0
    },
    right_10: {
      right: _constants.default.Width10 * -1
    },
    topMinus4: {
      top: -_constants.default.Width4
    },
    top8: {
      top: _constants.default.Width8
    },
    top10: {
      top: _constants.default.Width10
    },
    top14: {
      top: _constants.default.Width14
    },
    top16: {
      top: _constants.default.Width16
    },
    top20: {
      top: _constants.default.Width20
    },
    right8: {
      right: _constants.default.Width8
    },
    minWidth20: {
      minWidth: _constants.default.Width20
    },
    minWidth104: {
      minWidth: _constants.default.Width104
    },
    minWidthFull33: {
      minWidth: _constants.default.FullWidth33
    },
    minWidthFull70: {
      minWidth: _constants.default.FullWidth70
    },
    minWidth110: {
      minWidth: _constants.default.Width110
    },
    right24: {
      right: _constants.default.Width24
    },
    top24: {
      top: _constants.default.Width24
    },
    topMinus14: {
      top: _constants.default.WidthMinus14
    },
    topMinus24: {
      top: _constants.default.WidthMinus24
    },
    bottom12: {
      bottom: _constants.default.Width12
    },
    bottom24: {
      bottom: _constants.default.Width24
    },
    left0: {
      left: 0
    },
    left12: {
      left: _constants.default.Width12
    },
    left16: {
      left: _constants.default.Width16
    }
  });
