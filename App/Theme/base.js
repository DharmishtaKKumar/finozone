/*
 *   File : base.js
 *   Author URI : https://evoqins.com
 *   Description : file for base styling
 *   Integrations : null
 *   Version : v1.1
 */

import { StyleSheet } from 'react-native';

// manual imports
import COLOURS, { TAUPE_GRAY } from './colors';
import CONSTANTS from './constants';

export default StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  flexTwo: {
    flex: 2,
  },
  flexThree: {
    flex: 3,
  },
  flex10: {
    flex: 0.1,
  },
  flex20: {
    flex: 0.2,
  },
  flex30: {
    flex: 0.3,
  },
  flex40: {
    flex: 0.4,
  },
  flex50: {
    flex: 0.5,
  },
  flex60: {
    flex: 0.6,
  },
  flex70: {
    flex: 0.7,
  },
  flex80: {
    flex: 0.8,
  },
  flex90: {
    flex: 0.9,
  },
  flexGrowOne: {
    flexGrow: 1,
  },
  flexShrink: {
    flexShrink: 1,
  },
  justifyCenter: {
    justifyContent: 'center',
  },
  justifyFlexStart: {
    justifyContent: 'flex-start',
  },
  justifyFlexEnd: {
    justifyContent: 'flex-end',
  },
  alignItemsCenter: {
    alignItems: 'center',
  },
  spaceAround: {
    justifyContent: 'space-around',
  },
  textAlignRight: {
    textAlign: 'right',
  },
  alignItemsFlexEnd: {
    alignItems: 'flex-end',
  },
  alignItemsFlexStart: {
    alignItems: 'flex-start',
  },
  alignContentStart: {
    alignContent: 'flex-start',
  },
  alignContentCenter: {
    alignContent: 'center',
  },
  textAlignCenter: {
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  column: {
    flexDirection: 'column',
  },
  columnReverse: {
    flexDirection: 'column-reverse',
  },
  positionAbsoluteBottom: {
    position: 'absolute',
    bottom: 0,
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  overFlow: {
    overflow: 'hidden',
  },
  overFlowVisible: {
    overflow: 'visible',
  },
  alignSelfFlexStart: {
    alignSelf: 'flex-start',
  },
  alignSelfFlexEnd: {
    alignSelf: 'flex-end',
  },
  alignSelfCenter: {
    alignSelf: 'center',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  right: {
    right: 0,
  },
  textAlign: {
    textAlign: 'center',
  },
  textAlignLeft: {
    textAlign: 'left',
  },
  underLine: {
    textDecorationLine: 'underline',
  },
  lineThrough: {
    textDecorationLine: 'line-through',
  },
  textUppercase: {
    textTransform: 'uppercase',
  },
  activeZindex: {
    zIndex: 1,
  },
  zeroZindex: {
    zIndex: 0,
  },
  zeroZindex1: {
    zIndex: 1,
  },
  opacityDisable: {
    opacity: 0.4,
  },
  flexWrap: {
    flexWrap: 'wrap',
  },
  disabled: {
    opacity: 0.5,
  },
  position: {
    position: 'absolute',
  },

  fullWidth: {
    width: CONSTANTS.FullWidth,
  },
  fullWidth48: {
    width: CONSTANTS.FullWidth48,
  },
  fullWidth70: {
    width: CONSTANTS.FullWidth70,
  },
  fullWidth80: {
    width: CONSTANTS.FullWidth80,
  },
  fullWidth90: {
    width: CONSTANTS.FullWidth90,
  },
  fullWidth50: {
    width: CONSTANTS.FullWidth50,
  },
  fullWidth55: {
    width: CONSTANTS.FullWidth55,
  },
  fullHeight: {
    height: '100%',
  },
  fullHeight90: {
    height: '90%',
  },
  fullHeight80: {
    height: '80%',
  },
  fullHeight70: {
    height: '70%',
  },
  fullHeight60: {
    height: '60%',
  },
  fullHeight50: {
    height: '50%',
  },

  // fonts
  CatamaranExtraBold: {
    fontFamily: 'Catamaran-ExtraBold',
  },
  CatamaranSemiBold: {
    fontFamily: 'Catamaran-SemiBold',
  },
  CatamaranBold: {
    fontFamily: 'Catamaran-Bold',
  },
  CatamaranMedium: {
    fontFamily: 'Catamaran-Medium',
  },
  CatamaranRegular: {
    fontFamily: 'Catamaran-Regular',
  },
  CatamaranRegularItalic: {
    fontFamily: 'Catamaran-Italic',
  },
  CatamaranLight: {
    fontFamily: 'Catamaran-Light',
  },
  CatamaranThin: {
    fontFamily: 'Catamaran-Thin',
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


  // background Color
  backgroundColorModal: {
    backgroundColor: COLOURS.MODAL,
  },
  backgroundColorBlackGradient: {
    backgroundColor: COLOURS.BLACK_GRADIENT,
  },
  backgroundColorGradientGreen: {
    backgroundColor: COLOURS.GRADIENT_GREEN,
  },
  backgroundColorWhite: {
    backgroundColor: COLOURS.WHITE,
  },
  backgroundColorDarkerGreen: {
    backgroundColor: COLOURS.DARKER_GREEN,
  },
  backgroundColorWhiteSmoke: {
    backgroundColor: COLOURS.WHITE_SMOKE,
  },
  backgroundColorLightCream: {
    backgroundColor: COLOURS.LIGHT_CREAM,
  },
  backgroundColorLightishGreen: {
    backgroundColor: COLOURS.LIGHTISH_GREEN,
  },
  backgroundColorLiteGrey: {
    backgroundColor: COLOURS.LITE_GREY,
  },
  backgroundColorWhiteOut: {
    backgroundColor: COLOURS.WHITE_OUT,
  },
  backgroundColorGhostWhite: {
    backgroundColor: COLOURS.GHOST_WHITE,
  },
  backgroundColorVistaWhite: {
    backgroundColor: COLOURS.VISTA_WHITE,
  },
  backgroundColorGreyWhite: {
    backgroundColor: COLOURS.GREY_WHITE,
  },
  backgroundColorSnowSolid: {
    backgroundColor: COLOURS.SNOW_SOLID,
  },
  backgroundColorPrimary: {
    backgroundColor: COLOURS.PRIMARY_COLOR,
  },
  backgroundColorGreen: {
    backgroundColor: COLOURS.GREEN,
  },
  backgroundColorButton: {
    backgroundColor: COLOURS.BUTTON_COLOR,
  },
  backgroundColorTealBlue: {
    backgroundColor: COLOURS.TEAL_BLUE,
  },
  backgroundColorElfGreen: {
    backgroundColor: COLOURS.ELF_GREEN,
  },
  backgroundColorPeriwinkle: {
    backgroundColor: COLOURS.PERIWINKLE,
  },
  backgroundColorDarkishGrey: {
    backgroundColor: COLOURS.DARKISH_GREY,
  },
  backgroundColorSecondary: {
    backgroundColor: COLOURS.SECONDARY_COLOR,
  },
  backgroundColorChartGreen: {
    backgroundColor: COLOURS.CHART_GREEN,
  },
  backgroundColorOrange: {
    backgroundColor: COLOURS.ORANGE,
  },
  backgroundColorAlertOrangeDull: {
    backgroundColor: COLOURS.ALERT_ORANGE_DULL,
  },
  backgroundColorBluePurple: {
    backgroundColor: COLOURS.MAXIMUM_BLUE_PURPLE,
  },
  backgroundColorHawkesBlue: {
    backgroundColor: COLOURS.HAWKES_BLUE,
  },
  backgroundColorPiggyPink: {
    backgroundColor: COLOURS.PIGGY_PINK,
  },
  backgroundColorErrRed: {
    backgroundColor: COLOURS.ERR_RED,
  },
  backgroundColorVeryLightPink: {
    backgroundColor: COLOURS.VERY_LIGHT_PINK,
  },
  backgroundColorSpringGreen: {
    backgroundColor: COLOURS.MEDIUM_SPRING_GREEN,
  },
  backgroundColorVeryLightBlue: {
    backgroundColor: COLOURS.VERY_LIGHT_BLUE,
  },
  backgroundColorAliceBlue: {
    backgroundColor: COLOURS.ALICE_BLUE,
  },
  backgroundColorLightBlue: {
    backgroundColor: COLOURS.LIGHT_BLUE,
  },
  backgroundColorLightGreyBlue:{
    backgroundColor: COLOURS.LIGHT_GREY_BLUE
  },
  backgroundColorGreyGradient: {
    backgroundColor: COLOURS.GREY_GRADIENT,
  },
  backgroundColorZircon: {
    backgroundColor: COLOURS.ZIRCON,
  },
  backgroundColorRed: {
    backgroundColor: COLOURS.RED,
  },
  backgroundColorPastleYellow: {
    backgroundColor: COLOURS.PASTLE_YELOW,
  },
  backgroundColorPastleGreen: {
    backgroundColor: COLOURS.PASTLE_GREEN,
  },
  backgroundColorSailBlue: {
    backgroundColor: COLOURS.SAIL_BLUE
  },
  backgroundColorCrayolaGreen: {
    backgroundColor: COLOURS.CRAYOLA_GREEN,
  },
  backgroundColorCream: {
    backgroundColor: COLOURS.CREAM,
  },
  backgroundColorAquaGreen: {
    backgroundColor: COLOURS.AQUA_GREEN,
  },
  backgroundColorLiteLightGreyish: {
    backgroundColor: COLOURS.LITE_LIGHT_GREYISH,
  },
  backgroundColorLiteDarkGreyish: {
    backgroundColor: COLOURS.LITE_DARK_GREYISH,
  },
  backgroundColorLiteGrey: {
    backgroundColor: COLOURS.LITE_GREY,
  },
  backgroundColorRoseRed: {
    backgroundColor: COLOURS.ROSE_RED
  },
  backgroundColorLavender: {
    backgroundColor: COLOURS.LAVENDAR
  },
  backgroundColorLavenderBlue: {
    backgroundColor: COLOURS.LAVENDER_BLUE
  },
  backgroundColorLavenderLightBlue: {
    backgroundColor: COLOURS.LAVENDER_LIGHT_BLUE
  },
  backgroundColorLavenderBlush: {
    backgroundColor: COLOURS.LAVENDER_BLUSH
  },
  backgroundColorGainsBoro: {
    backgroundColor: COLOURS.GAINSBORO
  },
  backgroundColorLightSilver: {
    backgroundColor: COLOURS.LIGHT_SILVER
  },
  backgroundColorSoftPeachGrey: {
    backgroundColor: COLOURS.SOFT_PEACH_GREY
  },
  backgroundColorVodkaViolet: {
    backgroundColor: COLOURS.VODKA_VIOLET
  },
  backgroundColorCrayolaPeriwinkl: {
    backgroundColor: COLOURS.CRAYOLA_PERIWINKLE
  },
  backgroundColorMaximumBluePurple: {
    backgroundColor: COLOURS.MAXIMUM_BLUE_PURPLE
  },
  backgroundColorQuickSilver: {
    backgroundColor: COLOURS.QUICK_SILVER
  },
  backgroundColorCornflowerBlue: {
    backgroundColor: COLOURS.CORNFLOWER_BLUE
  },
  backgroundCarouselBlue: {
    backgroundColor: COLOURS.CAROUSEL_BLUE
  },
  backgroundColorBlueKoi: {
    backgroundColor: COLOURS.BLUE_KOI
  },
  backgroundColorChiliPepper: {
    backgroundColor: COLOURS.CHILI_PEPPER
  },

  // font weights
  fontWeight500: {
    fontWeight: '500',
  },

  // font size
  fontSize8: {
    fontSize: CONSTANTS.Width8,
  },
  fontSize9: {
    fontSize: CONSTANTS.Width9,
  },
  fontSize10: {
    fontSize: CONSTANTS.Width10,
  },
  fontSize11: {
    fontSize: CONSTANTS.Width11,
  },
  fontSize12: {
    fontSize: CONSTANTS.Width12,
  },
  fontSize14: {
    fontSize: CONSTANTS.Width14,
  },
  fontSize16: {
    fontSize: CONSTANTS.Width16,
  },
  fontSize18: {
    fontSize: CONSTANTS.Width18,
  },
  fontSize20: {
    fontSize: CONSTANTS.Width20,
  },
  fontSize22: {
    fontSize: CONSTANTS.Width22,
  },
  fontSize24: {
    fontSize: CONSTANTS.Width24,
  },
  fontSize32: {
    fontSize: CONSTANTS.Width32,
  },

  // line height
  lineHeight12: {
    lineHeight: CONSTANTS.Width12,
  },
  lineHeight14: {
    lineHeight: CONSTANTS.Width14,
  },
  lineHeight15: {
    lineHeight: CONSTANTS.Width15,
  },
  lineHeight17: {
    lineHeight: CONSTANTS.Width17,
  },
  lineHeight18: {
    lineHeight: CONSTANTS.Width18,
  },
  lineHeight19: {
    lineHeight: CONSTANTS.Width19,
  },
  lineHeight20: {
    lineHeight: CONSTANTS.Width20,
  },
  lineHeight21: {
    lineHeight: CONSTANTS.Width21,
  },
  lineHeight22: {
    lineHeight: CONSTANTS.Width22,
  },
  lineHeight23: {
    lineHeight: CONSTANTS.Width23,
  },
  lineHeight24: {
    lineHeight: CONSTANTS.Width24,
  },
  lineHeight25: {
    lineHeight: CONSTANTS.Width25,
  },
  lineHeight26: {
    lineHeight: CONSTANTS.Width26,
  },
  lineHeight29: {
    lineHeight: CONSTANTS.Width29,
  },
  lineHeight30: {
    lineHeight: CONSTANTS.Width30,
  },
  lineheight32: {
    lineHeight: CONSTANTS.Width32
  },
  lineHeight48: {
    lineHeight: CONSTANTS.Width48
  },

  // border width
  borderWidth4: {
    borderWidth: StyleSheet.hairlineWidth * 4,
  },
  borderWidth3: {
    borderWidth: StyleSheet.hairlineWidth * 3,
  },
  borderWidth2: {
    borderWidth: StyleSheet.hairlineWidth * 2,
  },
  borderWidth1: {
    borderWidth: StyleSheet.hairlineWidth * 1,
  },
  borderWidth0: {
    borderWidth: StyleSheet.hairlineWidth * 0,
  },

  borderDash: {
    gap: 7,
    borderStyle: 'dashed',
  },

  dottedBorder: {
    borderStyle: 'dotted',
  },
  solidBorder: {
    borderStyle: 'solid',
  },

  // border bottom width
  borderBottomWidth1: {
    borderBottomWidth: CONSTANTS.Width1,
  },
  borderBottomWidth2: {
    borderBottomWidth: CONSTANTS.Width2,
  },
  borderRightWidth1: {
    borderRightWidth: CONSTANTS.Width1,
  },
  // borderRightColorTopaz: {
  //   borderRightColor: COLOURS.TOPAZ,
  // },
  borderTopWidth1: {
    borderTopWidth: StyleSheet.hairlineWidth * 1,
  },
  borderTopWidth2: {
    borderTopWidth: StyleSheet.hairlineWidth * 2,
  },
  borderTopWidth3: {
    borderTopWidth: StyleSheet.hairlineWidth * 3,
  },
  borderLeftWidth1: {
    borderLeftWidth: CONSTANTS.Width1,
  },
  borderLeftWidth2: {
    borderLeftWidth: CONSTANTS.Width2,
  },
  borderLeftWidth3: {
    borderLeftWidth: CONSTANTS.Width3,
  },
  borderRightWidth3: {
    borderRightWidth: CONSTANTS.Width3,
  },
  borderBottomWidth6: {
    borderBottomWidth: CONSTANTS.Width6,
  },

  // border color
  borderColorPrimary: {
    borderColor: COLOURS.PRIMARY_COLOR,
  },
  borderColorGeyser: {
    borderColor: COLOURS.GEYSER_GREY,
  },
  borderColorQuickSilver: {
    borderColor: COLOURS.QUICK_SILVER,
  },
  borderColorButton: {
    borderColor: COLOURS.BUTTON_COLOR,
  },
  borderColorTransparent: {
    borderColor: 'transparent',
  },
  borderLeftColorTransparent: {
    borderLeftColor: 'transparent',
  },
  borderRightColorTransparent: {
    borderRightColor: 'transparent',
  },
  borderBottomColorGrey: {
    borderBottomColor: COLOURS.GREY,
  },
  borderBottomColorPrimary: {
    borderBottomColor: COLOURS.PRIMARY_COLOR,
  },
  borderBottomColorRaisinBlack: {
    borderBottomColor: COLOURS.RAISIN_BLACK,
  },
  borderLeftColorRed: {
    borderLeftColor: COLOURS.WARNING_TEXT_RED,
  },
  borderLeftColorErrRed: {
    borderLeftColor: COLOURS.ERR_RED,
  },
  borderLeftColorGreen: {
    borderLeftColor: COLOURS.WARNING_TEXT_GREEN,
  },
  borderLeftColorSuccessGreen: {
    borderLeftColor: COLOURS.SUCCESS_GREEN,
  },
  borderLeftColorPrimary: {
    borderLeftColor: COLOURS.PRIMARY_COLOR,
  },
  borderLeftColorSoftPeachGrey: {
    borderLeftColor: COLOURS.SOFT_PEACH_GREY,
  },
  borderBottomColorBrightGrey: {
    borderBottomColor: COLOURS.BRIGHT_GRAY,
  },
  borderBottomColorLightGrey: {
    borderBottomColor: COLOURS.LIGHT_GREY,
  },
  borderBottomColorSoftPeachGrey: {
    borderBottomColor: COLOURS.SOFT_PEACH_GREY,
  },
  borderColorBrightGrey: {
    borderColor: COLOURS.BRIGHT_GRAY,
  },
  borderColorDarkerishGrey: {
    borderColor: COLOURS.DARKERISH_GREY,
  },
  borderColorPaleGrey: {
    borderColor: COLOURS.PALE_GRAY,
  },
  borderColorBlack: {
    borderColor: COLOURS.BLACK,
  },
  borderColorBlackTheme: {
    borderColor: COLOURS.THEME_BLACK,
  },
  borderColorGrey77: {
    borderColor: COLOURS.GREY_77,
  },
  borderColorSuccessGreen: {
    borderColor: COLOURS.SUCCESS_GREEN,
  },
  borderColorLavenderLightBlue: {
    borderColor: COLOURS.LAVENDER_LIGHT_BLUE,
  },
  borderColorLiteRed: {
    borderColor: COLOURS.LITE_RED,
  },
  borderColorRed: {
    borderColor: COLOURS.RED,
  },
  borderColorErrorRed: {
    borderColor: COLOURS.ERR_RED,
  },
  borderColorWhite: {
    borderColor: COLOURS.WHITE
  },
  borderColorGreyWhite: {
    borderColor: COLOURS.GREY_WHITE
  },
  borderColorLustRed: {
    borderColor: COLOURS.LUST_RED,
  },
  borderColorSecondary: {
    borderColor: COLOURS.SECONDARY_COLOR,
  },
  borderColorGhostWhite: {
    borderColor: COLOURS.GHOST_WHITE,
  },
  borderColorGreyishWhite: {
    borderColor: COLOURS.GREYISH_WHITE,
  },
  borderColorSoftPeachGrey: {
    borderColor: COLOURS.SOFT_PEACH_GREY,
  },
  borderColorLiteLightGreyish: {
    borderColor: COLOURS.LITE_LIGHT_GREYISH,
  },
  borderColorLiteDarkGreyish: {
    borderColor: COLOURS.LITE_DARK_GREYISH,
  },

  // letter spacing
  letterSpacingNormal: {
    letterSpacing: 0.2
  },
  letterSpacingHalf: {
    letterSpacing: 0.5
  },
  letterSpacing: {
    letterSpacing: 1,
  },

  // color
  colorPrimary: {
    color: COLOURS.PRIMARY_COLOR
  },
  colorSilverFoil: {
    color: COLOURS.SILVER_FOIL
  },
  colorRed: {
    color: COLOURS.RED,
  },
  colorErrorRed: {
    color: COLOURS.ERR_RED,
  },
  colorDarkerGrey: {
    color: COLOURS.DARKER_GREY,
  },
  colorLinkBlue: {
    color: COLOURS.LINK_BLUE,
  },
  colorWhite: {
    color: COLOURS.WHITE,
  },
  colorGreen: {
    color: COLOURS.GREEN,
  },
  colorFerrariRed: {
    color: COLOURS.FERRARI_RED
  },
  colorLiteGrey: {
    color: COLOURS.LITE_GREY
  },
  colorGoldFoil: {
    color: COLOURS.GOLD_FOIL
  },
  colorFoilGreen: {
    color: COLOURS.FOIL_GREEN
  },
  colorGreyWhite: {
    color: COLOURS.GREY_WHITE
  },
  colorBlack: {
    color: COLOURS.BLACK,
  },
  colorBlackTheme: {
    color: COLOURS.THEME_BLACK,
  },
  colorLightishBlack: {
    color: COLOURS.LIGHTISH_BLACK,
  },
  colorLightBlack: {
    color: COLOURS.LIGHT_BLACK,
  },
  colorRaisinBlack: {
    color: COLOURS.RAISIN_BLACK,
  },
   colorOuterSpace: {
    color: COLOURS.OUTER_SPACE,
  },
  colorFadedBlack: {
    color: COLOURS.FADED_BLACK,
  },
  colorLightSilver: {
    color: COLOURS.LIGHT_SILVER,
  },
  colorSpanishGrey: {
    color: COLOURS.SPANISH_GREY,
  },
  colorSmokeyGrey: {
    color: COLOURS.SMOKEY_GREY,
  },
  colorArgent: {
    color: COLOURS.ARGENT,
  },
  colorUltraMarineBlue: {
    color: COLOURS.ULTRAMARINE_BLUE,
  },
  colorCrayolaGreen: {
    color: COLOURS.CRAYOLA_GREEN,
  },
  colorAquaGreen: {
    color: COLOURS.AQUA_GREEN,
  },
  colorPastleGreen: {
    color: COLOURS.PASTLE_GREEN,
  },
  colorSuccessGreen: {
    color: COLOURS.SUCCESS_GREEN,
  },
  colorDavysGrey: {
    color: COLOURS.DAVYS_GREY,
  },
  colorGunSmokeGrey: {
    color: COLOURS.GUN_SMOKE_GREY,
  },
  colorBlackishLight: {
    color: COLOURS.BLACKISH_LIGHT,
  },
  colorSecondaryGrey: {
    color: COLOURS.SECONDARY_GREY,
  },
  colorNightBlack: {
    color: COLOURS.NIGHT_BLACK,
  },
  colorLiteLightGrey: {
    color: COLOURS.LITE_LIGHT_GREY,
  },
  colorGeyserGrey: {
    color: COLOURS.GEYSER_GREY,
  },
  colorCarbonGrey: {
    color: COLOURS.CARBON_GREY,
  },
  colorQuartzBlack: {
    color: COLOURS.QUARTZ,
  },
    colorDarkQuartz: {
    color: COLOURS.DARK_QUARTZ,
  },
  colorSilverFoil: {
    color: COLOURS.SILVER_FOIL,
  },
  colorPrimary: {
    color: COLOURS.PRIMARY_COLOR,
  },
  colorButton: {
    color: COLOURS.BUTTON_COLOR,
  },
  colorSecondary: {
    color: COLOURS.SECONDARY_COLOR,
  },
  colorBlackOvile: {
    color: COLOURS.BLACK_OLIVE,
  },
  colorEgyptianBlue: {
    color: COLOURS.EGYPTIAN_BLUE,
  },
  colorSonicSilver: {
    color: COLOURS.SONIC_SILVER,
  },
  colorOliveBlack: {
    color: COLOURS.OLIVE_BLACK,
  },
  colorMediumSpringGreen: {
    color: COLOURS.MEDIUM_SPRING_GREEN
  },
  colorStatusGreen: {
    color: COLOURS.STATUS_GREEN
  },
  colorGhostWhite: {
    color: COLOURS.GHOST_WHITE
  },
  colorMediumSlateBlue: {
    color: COLOURS.MEDIUM_SLATE_BLUE,
  },
  colorDarkGrey: {
    color: COLOURS.DARK_GREY
  },
  colorTaupeGray: {
    color: COLOURS.TAUPE_GRAY
  },
  colorGraniteGray: {
    color: COLOURS.GRANITE_GRAY
  },
  colorTrout: {
    color: COLOURS.TROUT
  },
  colorEucalyptus: {
    color: COLOURS.EUCALYPTUS,
  },
  colorFireOpal: {
    color: COLOURS.FIRE_OPAL,
  },
  colorJuneBud: {
    color: COLOURS.JUNE_BUD,
  },
  // colorBitterSweet: {
  //   color: COLOURS.BITTERSWEET,
  // },
  colorAliceBlue: {
    color: COLOURS.ALICE_BLUE,
  },
  colorCornflowerBlue: {
    color: COLOURS.CORNFLOWER_BLUE,
  },
  colorBlue: {
    color: COLOURS.BLUE,
  },
  colorCorpusTextErr: {
    color: COLOURS.CORPUS_TEXT_ERR,
  },
  colorOceanDarkBlue: {
    color: COLOURS.OCEAN_DARK_BLUE
  },
  colorAlertOrange: {
    color: COLOURS.ALERT_ORANGE
  },
  colorVividBlue: {
    color: COLOURS.VIVID_BLUE
  },


  // colorDixie: {
  //   color: COLOURS.DIXIE,
  // },
  // colorDeepGreen: {
  //   color: COLOURS.DEEP_GREEN,
  // },

  // background color
  backgroundColorViolet: {
    backgroundColor: COLOURS.VIOLET,
  },
  backgroundColorElectricViolet: {
    backgroundColor: COLOURS.ELECTRIC_VIOLET,
  },
  backgroundColorElectricVioletLite: {
    backgroundColor: COLOURS.ELECTRIC_VIOLET_LITE,
  },
  backgroundColorBlur: {
    backgroundColor: COLOURS.BLUR,
  },
  backgroundColorHaiti: {
    backgroundColor: COLOURS.HAITI,
  },
  backgroundColorBlack: {
    backgroundColor: COLOURS.BLACK,
  },
  backgroundColorDarkerishGrey: {
    backgroundColor: COLOURS.DARKERISH_GREY,
  },
  backgroundColorRaisinBlack: {
    backgroundColor: COLOURS.RAISIN_BLACK,
  },
  backgroundColorTopaz: {
    backgroundColor: COLOURS.TOPAZ,
  },
  backgroundColorBitterSweet: {
    backgroundColor: COLOURS.BITTERSWEET,
  },
  backgroundColorCyanGreen: {
    backgroundColor: COLOURS.CYAN_GREEN
  },
  backgroundColorLiteBlue: {
    backgroundColor: COLOURS.LITE_BLUE
  },
  backgroundColorUfoGreen: {
    backgroundColor: COLOURS.UFO_GREEN
  },
  backgroundColorSuccessGreen: {
    backgroundColor: COLOURS.SUCCESS_GREEN
  },

  // margin top
  // marginTopMinus128:{
  // 	marginTop: -(CONSTANTS.Width128)
  // },
  // marginTopMinus136:{
  // 	marginTop: -(CONSTANTS.Width136)
  // },

  margin6: {
    margin: CONSTANTS.Width6
  },
  margin8: {
    margin: CONSTANTS.Width8
  },
  margin16: {
    margin: CONSTANTS.Width16
  },
  margin20: {
    margin: CONSTANTS.Width20
  },
  marginBottomMinus4: {
    marginBottom: -(CONSTANTS.Width4)
  },
  marginBottomMinus5: {
    marginBottom: -(CONSTANTS.Width5)
  },
  marginBottomMinus6: {
    marginBottom: -(CONSTANTS.Width6)
  },
  marginBottomMinus8: {
    marginBottom: -(CONSTANTS.Width8)
  },
  marginBottomMinus10: {
    marginBottom: -(CONSTANTS.Width10)
  },

  marginRightMinus4:{
    marginRight: -(CONSTANTS.Width4)
  },
  marginRightMinus10: {
    marginRight: -(CONSTANTS.Width10)
  },

  marginLeftMinus10: {
    marginLeft: -(CONSTANTS.Width10)
  },

  marginTopMinus2: {
    marginTop: -(CONSTANTS.Width2)
  },
  marginTopMinus4: {
    marginTop: -(CONSTANTS.Width4)
  },
  marginTopMinus5: {
    marginTop: -(CONSTANTS.Width5)
  },
  marginTopMinus6: {
    marginTop: -(CONSTANTS.Width6)
  },
  marginTopMinus8: {
    marginTop: -(CONSTANTS.Width8)
  },
  marginTopMinus10: {
    marginTop: -(CONSTANTS.Width10)
  },
  marginTopMinus12: {
    marginTop: -(CONSTANTS.Width12)
  },
  marginTopMinus16: {
    marginTop: -(CONSTANTS.Width16)
  },
  marginTopMinus14: {
    marginTop: -(CONSTANTS.Width14)
  },
  marginTopMinus20: {
    marginTop: -(CONSTANTS.Width20)
  },
  marginTopMinus24: {
    marginTop: -(CONSTANTS.Width24)
  },
  marginTopMinus36: {
    marginTop: -(CONSTANTS.Width36)
  },
  marginTopMinus40: {
    marginTop: -(CONSTANTS.Width40)
  },
  marginTopMinus56: {
    marginTop: -(CONSTANTS.Width56)
  },
  marginTopMinus89: {
    marginTop: -(CONSTANTS.Width89)
  },
  marginTopMinus96: {
    marginTop: -(CONSTANTS.Width96)
  },
  marginTopMinus120: {
    marginTop: -(CONSTANTS.Width120)
  },
  marginTopMinus150: {
    marginTop: -(CONSTANTS.Width150)
  },
  marginTopMinus175: {
    marginTop: -(CONSTANTS.Width175)
  },
  marginTop2: {
    marginTop: CONSTANTS.Width2,
  },
  marginTop4: {
    marginTop: CONSTANTS.Width4,
  },
  marginTop5: {
    marginTop: CONSTANTS.Width5,
  },
  marginTop6: {
    marginTop: CONSTANTS.Width6,
  },
  marginTop7: {
    marginTop: CONSTANTS.Width7,
  },
  marginTop8: {
    marginTop: CONSTANTS.Width8,
  },
  marginTop10: {
    marginTop: CONSTANTS.Width10,
  },
  marginTop11: {
    marginTop: CONSTANTS.Width11,
  },
  marginTop12: {
    marginTop: CONSTANTS.Width12,
  },
  marginTop14: {
    marginTop: CONSTANTS.Width14,
  },
  marginTop16: {
    marginTop: CONSTANTS.Width16,
  },
  marginTop18: {
    marginTop: CONSTANTS.Width18,
  },
  marginTop20: {
    marginTop: CONSTANTS.Width20,
  },
  marginTop22: {
    marginTop: CONSTANTS.Width22,
  },
  marginTop24: {
    marginTop: CONSTANTS.Width24,
  },
  marginTop27: {
    marginTop: CONSTANTS.Width27,
  },
  marginTop28: {
    marginTop: CONSTANTS.Width28,
  },
  marginTop30: {
    marginTop: CONSTANTS.Width30,
  },
  marginTop32: {
    marginTop: CONSTANTS.Width32,
  },
  marginTop39: {
    marginTop: CONSTANTS.Width39,
  },
  marginTop40: {
    marginTop: CONSTANTS.Width40,
  },
  marginTop42: {
    marginTop: CONSTANTS.Width42,
  },
  marginTop48: {
    marginTop: CONSTANTS.Width48,
  },
  marginTop56: {
    marginTop: CONSTANTS.Width56,
  },
  marginTop62: {
    marginTop: CONSTANTS.Width62,
  },
  marginTop64: {
    marginTop: CONSTANTS.Width64,
  },
  marginTop70: {
    marginTop: CONSTANTS.Width70,
  },
  marginTop71: {
    marginTop: CONSTANTS.Width71,
  },
  marginTop80: {
    marginTop: CONSTANTS.Width80,
  },
  marginTop90: {
    marginTop: CONSTANTS.Width90,
  },
  marginTop100: {
    marginTop: CONSTANTS.Width100,
  },
  marginTop104: {
    marginTop: CONSTANTS.Width104,
  },
  marginTop136: {
    marginTop: CONSTANTS.Width136,
  },

  // margin vertical
  marginVerticalMinusHalf: {
    marginVertical: -CONSTANTS.Width1 * 0.5,
  },
  marginVerticalMinus1: {
    marginVertical: -CONSTANTS.Width1,
  },
  marginVerticalMinus2: {
    marginVertical: -CONSTANTS.Width2,
  },
  marginVertical8: {
    marginVertical: CONSTANTS.Width8,
  },
  marginVertical16: {
    marginVertical: CONSTANTS.Width16,
  },
  marginVertical24: {
    marginVertical: CONSTANTS.Width24,
  },

  // margin horizontal
  marginHorizontal0: {
    marginHorizontal: 0,
  },
  marginHorizontal10: {
    marginHorizontal: CONSTANTS.Width10,
  },
  marginHorizontal16: {
    marginHorizontal: CONSTANTS.Width16,
  },
  marginHorizontal20: {
    marginHorizontal: CONSTANTS.Width20,
  },

  // margin bottom
  marginBottom2: {
    marginBottom: CONSTANTS.Width2,
  },
  marginBottom4: {
    marginBottom: CONSTANTS.Width4,
  },
  marginBottom8: {
    marginBottom: CONSTANTS.Width8,
  },
  marginBottom10: {
    marginBottom: CONSTANTS.Width10,
  },
  marginBottom12: {
    marginBottom: CONSTANTS.Width12,
  },
  marginBottom14: {
    marginBottom: CONSTANTS.Width14,
  },
  marginBottom16: {
    marginBottom: CONSTANTS.Width16,
  },
  marginBottom18: {
    marginBottom: CONSTANTS.Width18,
  },
  marginBottom20: {
    marginBottom: CONSTANTS.Width20,
  },
  marginBottom24: {
    marginBottom: CONSTANTS.Width24,
  },
  marginBottom29: {
    marginBottom: CONSTANTS.Width29,
  },
  marginBottom30: {
    marginBottom: CONSTANTS.Width30,
  },
  marginBottom32: {
    marginBottom: CONSTANTS.Width32,
  },
  marginBottom34: {
    marginBottom: CONSTANTS.Width34,
  },
  marginBottom38: {
    marginBottom: CONSTANTS.Width38,
  },
  marginBottom40: {
    marginBottom: CONSTANTS.Width40,
  },
  marginBottom42: {
    marginBottom: CONSTANTS.Width45,
  },
  marginBottom45: {
    marginBottom: CONSTANTS.Width45,
  },
  marginBottom56: {
    marginBottom: CONSTANTS.Width56,
  },
  marginBottom66: {
    marginBottom: CONSTANTS.Width66,
  },
  marginBottom70: {
    marginBottom: CONSTANTS.Width70,
  },
  marginBottom73: {
    marginBottom: CONSTANTS.Width73,
  },
  marginBottom80: {
    marginBottom: CONSTANTS.Width80,
  },
  marginBottom96: {
    marginBottom: CONSTANTS.Width96,
  },
  marginBottom110: {
    marginBottom: CONSTANTS.Width110,
  },
  marginBottom120: {
    marginBottom: CONSTANTS.Width120,
  },
  marginBottom147: {
    marginBottom: CONSTANTS.Width147,
  },


  // marginLeft
  marginLeft1: {
    marginLeft: CONSTANTS.Width1,
  },
  marginLeft2: {
    marginLeft: CONSTANTS.Width2,
  },
  marginLeft4: {
    marginLeft: CONSTANTS.Width4,
  },
  marginLeft5: {
    marginLeft: CONSTANTS.Width5,
  },
  marginLeft6: {
    marginLeft: CONSTANTS.Width6,
  },
  marginLeft8: {
    marginLeft: CONSTANTS.Width8,
  },
  marginLeft10: {
    marginLeft: CONSTANTS.Width10,
  },
  marginLeft11: {
    marginLeft: CONSTANTS.Width11,
  },
  marginLeft12: {
    marginLeft: CONSTANTS.Width12,
  },
  marginLeft14: {
    marginLeft: CONSTANTS.Width14,
  },
  marginLeft16: {
    marginLeft: CONSTANTS.Width16,
  },
  marginLeft20: {
    marginLeft: CONSTANTS.Width20,
  },
  marginLeft22: {
    marginLeft: CONSTANTS.Width22,
  },
  marginLeft24: {
    marginLeft: CONSTANTS.Width24,
  },
  marginLeft26: {
    marginLeft: CONSTANTS.Width26,
  },
  marginLeft27: {
    marginLeft: CONSTANTS.Width27,
  },
  marginLeft30: {
    marginLeft: CONSTANTS.Width30,
  },
  marginLeft40: {
    marginLeft: CONSTANTS.Width40,
  },

  // marginRight
  marginRight2: {
    marginRight: CONSTANTS.Width2,
  },
  marginRight4: {
    marginRight: CONSTANTS.Width4,
  },
  marginRight5: {
    marginRight: CONSTANTS.Width5,
  },
  marginRight6: {
    marginRight: CONSTANTS.Width6,
  },
  marginRight8: {
    marginRight: CONSTANTS.Width8,
  },
  marginRight10: {
    marginRight: CONSTANTS.Width10,
  },
  marginRight11: {
    marginRight: CONSTANTS.Width11,
  },
  marginRight12: {
    marginRight: CONSTANTS.Width12,
  },
  marginRight14: {
    marginRight: CONSTANTS.Width14,
  },
  marginRight16: {
    marginRight: CONSTANTS.Width16,
  },
  marginRight20: {
    marginRight: CONSTANTS.Width20,
  },
  marginRight24: {
    marginRight: CONSTANTS.Width24,
  },
  marginRight30: {
    marginRight: CONSTANTS.Width30,
  },
  marginRight32: {
    marginRight: CONSTANTS.Width32,
  },
  marginRight40: {
    marginRight: CONSTANTS.Width40,
  },

  // padding right
  paddingRight20: {
    paddingRight: CONSTANTS.Width20,
  },
  paddingRight40: {
    paddingRight: CONSTANTS.Width40,
  },
  paddingRight46: {
    paddingRight: CONSTANTS.Width46,
  },
  paddingRight60: {
    paddingRight: CONSTANTS.Width60,
  },
  paddingRight108: {
    paddingRight: CONSTANTS.Width108,
  },
  paddingRight123: {
    paddingRight: CONSTANTS.Width123,
  },
  paddingRight185: {
    paddingRight: CONSTANTS.Width185,
  },
  paddingRight230: {
    paddingRight: CONSTANTS.Width230,
  },

  // padding bottom
  paddingBottom4: {
    paddingBottom: CONSTANTS.Width4,
  },
  paddingBottom8: {
    paddingBottom: CONSTANTS.Width8,
  },
  paddingBottom12: {
    paddingBottom: CONSTANTS.Width12,
  },
  paddingBottom16: {
    paddingBottom: CONSTANTS.Width16,
  },
  paddingBottom18: {
    paddingBottom: CONSTANTS.Width18,
  },
  paddingBottom20: {
    paddingBottom: CONSTANTS.Width20,
  },
  paddingBottom24: {
    paddingBottom: CONSTANTS.Width24,
  },
  paddingBottom32: {
    paddingBottom: CONSTANTS.Width32,
  },
  paddingBottom46: {
    paddingBottom: CONSTANTS.Width46,
  },
  paddingBottom48: {
    paddingBottom: CONSTANTS.Width48,
  },
  paddingBottom64: {
    paddingBottom: CONSTANTS.Width64,
  },
  paddingBottom66: {
    paddingBottom: CONSTANTS.Width66,
  },
  paddingBottom76: {
    paddingBottom: CONSTANTS.Width76,
  },
  paddingBottom80: {
    paddingBottom: CONSTANTS.Width80,
  },
  paddingBottom96: {
    paddingBottom: CONSTANTS.Width96,
  },
  paddingBottom100: {
    paddingBottom: CONSTANTS.Width100,
  },
  paddingBottom124: {
    paddingBottom: CONSTANTS.Width124,
  },
  paddingBottom153: {
    paddingBottom: CONSTANTS.Width153,
  },
  paddingBottom230: {
    paddingBottom: CONSTANTS.Width230,
  },

  // padding top
  paddingTop2: {
    paddingTop: CONSTANTS.Width2,
  },
  paddingTop4: {
    paddingTop: CONSTANTS.Width4,
  },
  paddingTop8: {
    paddingTop: CONSTANTS.Width8,
  },
  paddingTop10: {
    paddingTop: CONSTANTS.Width10,
  },
  paddingTop12: {
    paddingTop: CONSTANTS.Width12,
  },
  paddingTop14: {
    paddingTop: CONSTANTS.Width14,
  },
  paddingTop16: {
    paddingTop: CONSTANTS.Width16,
  },
  paddingTop17: {
    paddingTop: CONSTANTS.Width17,
  },
  paddingTop18: {
    paddingTop: CONSTANTS.Width18,
  },
  paddingTop20: {
    paddingTop: CONSTANTS.Width20,
  },
  paddingTop24: {
    paddingTop: CONSTANTS.Width24,
  },
  paddingTop31: {
    paddingTop: CONSTANTS.Width31,
  },
  paddingTop32: {
    paddingTop: CONSTANTS.Width32,
  },
  paddingTop36: {
    paddingTop: CONSTANTS.Width36,
  },
  paddingTop46: {
    paddingTop: CONSTANTS.Width46,
  },
  paddingTop50: {
    paddingTop: CONSTANTS.Width50,
  },
  paddingTop56: {
    paddingTop: CONSTANTS.Width56,
  },
  paddingTop64: {
    paddingTop: CONSTANTS.Width64,
  },
  paddingTop76: {
    paddingTop: CONSTANTS.Width76,
  },
  paddingTop100: {
    paddingTop: CONSTANTS.Width100,
  },
  paddingTop138: {
    paddingTop: CONSTANTS.Width138,
  },
  paddingTop140: {
    paddingTop: CONSTANTS.Width140,
  },
  paddingTop156: {
    paddingTop: CONSTANTS.Width156,
  },
  paddingTop182: {
    paddingTop: CONSTANTS.Width182,
  },


  // padding left
  paddingLeft2: {
    paddingLeft: CONSTANTS.Width2,
  },
  paddingLeft6: {
    paddingLeft: CONSTANTS.Width6,
  },
  paddingLeft7: {
    paddingLeft: CONSTANTS.Width7,
  },
  paddingLeft9: {
    paddingLeft: CONSTANTS.Width9,
  },
  paddingLeft10: {
    paddingLeft: CONSTANTS.Width10,
  },
  paddingLeft19: {
    paddingLeft: CONSTANTS.Width19,
  },
  paddingLeft31: {
    paddingLeft: CONSTANTS.Width31,
  },
  paddingLeft34: {
    paddingLeft: CONSTANTS.Width34,
  },
  paddingLeft36: {
    paddingLeft: CONSTANTS.Width36,
  },
  paddingLeft258: {
    paddingLeft: CONSTANTS.Width258,
  },

  // width
  heightWidth4: {
    width: CONSTANTS.Width4,
    height: CONSTANTS.Width4,
  },
  heightWidth5: {
    width: CONSTANTS.Width5,
    height: CONSTANTS.Width5,
  },
  heightWidth6: {
    width: CONSTANTS.Width6,
    height: CONSTANTS.Width6,
  },
  heightWidth8: {
    width: CONSTANTS.Width8,
    height: CONSTANTS.Width8,
  },
  heightWidth10: {
    width: CONSTANTS.Width10,
    height: CONSTANTS.Width10,
  },
  heightWidth12: {
    width: CONSTANTS.Width12,
    height: CONSTANTS.Width12,
  },
  heightWidth14: {
    width: CONSTANTS.Width14,
    height: CONSTANTS.Width14,
  },
  heightWidth15: {
    width: CONSTANTS.Width15,
    height: CONSTANTS.Width15,
  },
  heightWidth16: {
    width: CONSTANTS.Width16,
    height: CONSTANTS.Width16,
  },
  heightWidth18: {
    width: CONSTANTS.Width18,
    height: CONSTANTS.Width18,
  },
  heightWidth20: {
    width: CONSTANTS.Width20,
    height: CONSTANTS.Width20,
  },
  heightWidth22: {
    width: CONSTANTS.Width22,
    height: CONSTANTS.Width22,
  },
  heightWidth24: {
    width: CONSTANTS.Width24,
    height: CONSTANTS.Width24,
  },
  heightWidth26: {
    width: CONSTANTS.Width26,
    height: CONSTANTS.Width26,
  },
  heightWidth28: {
    width: CONSTANTS.Width28,
    height: CONSTANTS.Width28,
  },
  heightWidth32: {
    width: CONSTANTS.Width32,
    height: CONSTANTS.Width32,
  },
  heightWidth36: {
    width: CONSTANTS.Width36,
    height: CONSTANTS.Width36,
  },
  heightWidth40: {
    width: CONSTANTS.Width40,
    height: CONSTANTS.Width40,
  },
  heightWidth44: {
    width: CONSTANTS.Width44,
    height: CONSTANTS.Width44,
  },
  heightWidth48: {
    width: CONSTANTS.Width48,
    height: CONSTANTS.Width48,
  },
  height52Width48: {
    width: CONSTANTS.Width48,
    height: CONSTANTS.Width52,
  },
  heightWidth56: {
    width: CONSTANTS.Width56,
    height: CONSTANTS.Width56,
  },
  heightWidth60: {
    width: CONSTANTS.Width60,
    height: CONSTANTS.Width60,
  },
  heightWidth64: {
    width: CONSTANTS.Width64,
    height: CONSTANTS.Width64,
  },
  heightWidth69: {
    width: CONSTANTS.Width69,
    height: CONSTANTS.Width69,
  },
  heightWidth72: {
    width: CONSTANTS.Width72,
    height: CONSTANTS.Width72,
  },
  heightWidth85: {
    width: CONSTANTS.Width85,
    height: CONSTANTS.Width85,
  },
  heightWidth88: {
    width: CONSTANTS.Width88,
    height: CONSTANTS.Width88,
  },
  heightWidth98: {
    width: CONSTANTS.Width98,
    height: CONSTANTS.Width98,
  },
  heightWidth100: {
    width: CONSTANTS.Width100,
    height: CONSTANTS.Width100,
  },
  heightWidth102: {
    width: CONSTANTS.Width102,
    height: CONSTANTS.Width102,
  },
  heightWidth104: {
    width: CONSTANTS.Width104,
    height: CONSTANTS.Width104,
  },
  heightWidth116: {
    width: CONSTANTS.Width116,
    height: CONSTANTS.Width116,
  },
  heightWidth124: {
    width: CONSTANTS.Width124,
    height: CONSTANTS.Width124,
  },
  heightWidth141: {
    width: CONSTANTS.Width141,
    height: CONSTANTS.Width141,
  },
  heightWidth180: {
    width: CONSTANTS.Width180,
    height: CONSTANTS.Width180,
  },
  heightWidth218: {
    width: CONSTANTS.Width218,
    height: CONSTANTS.Width218,
  },
  heightWidth290: {
    width: CONSTANTS.Width290,
    height: CONSTANTS.Width290,
  },

  // TouchableOpacity hitSlops
  hitSlop5: {
    top: CONSTANTS.Width5,
    bottom: CONSTANTS.Width5,
    left: CONSTANTS.Width5,
    right: CONSTANTS.Width5,
  },
  hitSlopVertical5: {
    top: CONSTANTS.Width5,
    bottom: CONSTANTS.Width5,
    left: 0,
    right: 0,
  },

  // width
  width: {
    width: CONSTANTS.Width,
  },
  width0: {
    width: CONSTANTS.Width0,
  },
  width2: {
    width: CONSTANTS.Width2,
  },
  width6: {
    width: CONSTANTS.Width6,
  },
  width8: {
    width: CONSTANTS.Width8,
  },
  width10: {
    width: CONSTANTS.Width10,
  },
  width12: {
    width: CONSTANTS.Width12,
  },
  width16: {
    width: CONSTANTS.Width16,
  },
  width18: {
    width: CONSTANTS.Width18,
  },
  width20: {
    width: CONSTANTS.Width20,
  },
  width24: {
    width: CONSTANTS.Width24,
  },
  width70: {
    width: CONSTANTS.Width70,
  },
  Width75: {
    width: CONSTANTS.Width75,
  },
  width95: {
    width: CONSTANTS.Width95,
  },
  Width113: {
    width: CONSTANTS.Width113,
  },
  width115: {
    width: CONSTANTS.Width115,
  },
  width120: {
    width: CONSTANTS.Width120,
  },
  Width153: {
    width: CONSTANTS.Width153,
  },
  Width155: {
    width: CONSTANTS.Width155,
  },
  Width175: {
    width: CONSTANTS.Width175,
  },
  width180: {
    width: CONSTANTS.Width180,
  },
  width188: {
    width: CONSTANTS.Width188,
  },
  Width191: {
    width: CONSTANTS.Width191,
  },
  width194: {
    width: CONSTANTS.Width194,
  },
  width196: {
    width: CONSTANTS.Width196,
  },
  Width28: {
    width: CONSTANTS.Width28,
  },
  Width32: {
    width: CONSTANTS.Width32,
  },
  Width35: {
    width: CONSTANTS.Width35,
  },
  Width37: {
    width: CONSTANTS.Width37,
  },
  Width40: {
    width: CONSTANTS.Width40,
  },
  Width44: {
    width: CONSTANTS.Width44,
  },
  Width48: {
    width: CONSTANTS.Width48,
  },
  Width52: {
    width: CONSTANTS.Width52,
  },
  Width54: {
    width: CONSTANTS.Width54,
  },
  Width56: {
    width: CONSTANTS.Width56,
  },
  Width59: {
    width: CONSTANTS.Width59,
  },
  Width60: {
    width: CONSTANTS.Width60,
  },
  Width62: {
    width: CONSTANTS.Width62,
  },
  Width65: {
    width: CONSTANTS.Width65,
  },
  Width68: {
    width: CONSTANTS.Width68,
  },
  Width72: {
    width: CONSTANTS.Width72,
  },
  Width78: {
    width: CONSTANTS.Width78,
  },
  Width80: {
    width: CONSTANTS.Width80,
  },
  Width84: {
    width: CONSTANTS.Width84,
  },
  Width89: {
    width: CONSTANTS.Width89,
  },
  Width90: {
    width: CONSTANTS.Width90,
  },
  Width93: {
    width: CONSTANTS.Width93,
  },
  width94: {
    width: CONSTANTS.Width94,
  },
  Width98: {
    width: CONSTANTS.Width98,
  },
  Width100: {
    width: CONSTANTS.Width100,
  },
  Width102: {
    width: CONSTANTS.Width102,
  },
  Width104: {
    width: CONSTANTS.Width104,
  },
  Width110: {
    width: CONSTANTS.Width110,
  },
  Width118: {
    width: CONSTANTS.Width118,
  },
  Width130: {
    width: CONSTANTS.Width130,
  },
  Width133: {
    width: CONSTANTS.Width133,
  },
  Width134: {
    width: CONSTANTS.Width134,
  },
  Width132: {
    width: CONSTANTS.Width132,
  },
  Width142: {
    width: CONSTANTS.Width142,
  },
  Width146: {
    width: CONSTANTS.Width146,
  },
  Width148: {
    width: CONSTANTS.Width148,
  },
  Width152: {
    width: CONSTANTS.Width152,
  },
  Width156: {
    width: CONSTANTS.Width156,
  },
  Width160: {
    width: CONSTANTS.Width160,
  },
  Width162: {
    width: CONSTANTS.Width162,
  },
  width210: {
    width: CONSTANTS.Width210,
  },
  width218: {
    width: CONSTANTS.Width218,
  },
  width222: {
    width: CONSTANTS.Width222,
  },
  width225: {
    width: CONSTANTS.Width225,
  },
  width200: {
    width: CONSTANTS.Width200,
  },
  Width230: {
    width: CONSTANTS.Width230,
  },
  Width238: {
    width: CONSTANTS.Width238,
  },
  Width240: {
    width: CONSTANTS.Width240,
  },
  Width243: {
    width: CONSTANTS.Width243,
  },
  Width245: {
    width: CONSTANTS.Width245,
  },
  Width246: {
    width: CONSTANTS.Width246,
  },
  Width249: {
    width: CONSTANTS.Width249,
  },
  width250: {
    width: CONSTANTS.Width250,
  },
  width258: {
    width: CONSTANTS.Width258,
  },
  width267: {
    width: CONSTANTS.Width267,
  },
  width278: {
    width: CONSTANTS.Width278,
  },
  width290: {
    width: CONSTANTS.Width290,
  },
  width280: {
    width: CONSTANTS.Width280,
  },
  width268: {
    width: CONSTANTS.Width268,
  },
  width270: {
    width: CONSTANTS.Width270,
  },
  width296: {
    width: CONSTANTS.Width296,
  },
  Width306: {
    width: CONSTANTS.Width306,
  },
  Width312: {
    width: CONSTANTS.Width312,
  },
  Width316: {
    width: CONSTANTS.Width316,
  },
  Width318: {
    width: CONSTANTS.Width318,
  },
  Width326: {
    width: CONSTANTS.Width326,
  },
  Width328: {
    width: CONSTANTS.Width328,
  },
  width342: {
    width: CONSTANTS.Width342,
  },
  width348: {
    width: CONSTANTS.Width348,
  },
  width336: {
    width: CONSTANTS.Width336,
  },
  width340: {
    width: CONSTANTS.Width340,
  },
  width358: {
    width: CONSTANTS.Width358,
  },
  width370: {
    width: CONSTANTS.Width370,
  },
  width374: {
    width: CONSTANTS.Width374,
  },

  // height
  height0: {
    height: CONSTANTS.Width0,
  },
  height1: {
    height: StyleSheet.hairlineWidth * 1,
  },
  height2: {
    height: CONSTANTS.Width2,
  },
  height4: {
    height: CONSTANTS.Width4,
  },
  height8: {
    height: CONSTANTS.Width8,
  },
  height10: {
    height: CONSTANTS.Width10,
  },
  height11: {
    height: CONSTANTS.Width11,
  },
  height12: {
    height: CONSTANTS.Width12,
  },
  height13: {
    height: CONSTANTS.Width13,
  },
  height14: {
    height: CONSTANTS.Width14,
  },
  height15: {
    height: CONSTANTS.Width15,
  },
  height17: {
    height: CONSTANTS.Width17,
  },
  height20: {
    height: CONSTANTS.Width20,
  },
  height22: {
    height: CONSTANTS.Width22,
  },
  height24: {
    height: CONSTANTS.Width24,
  },
  height25: {
    height: CONSTANTS.Width25,
  },
  height28: {
    height: CONSTANTS.Width28,
  },
  height30: {
    height: CONSTANTS.Width30,
  },
  height32: {
    height: CONSTANTS.Width32,
  },
  height34: {
    height: CONSTANTS.Width34,
  },
  height36: {
    height: CONSTANTS.Width36,
  },
  height37: {
    height: CONSTANTS.Width37,
  },
  height38: {
    height: CONSTANTS.Width38,
  },
  height40: {
    height: CONSTANTS.Width40,
  },
  height43: {
    height: CONSTANTS.Width43,
  },
  height44: {
    height: CONSTANTS.Width44,
  },
  height48: {
    height: CONSTANTS.Width48,
  },
  height49: {
    height: CONSTANTS.Width49,
  },
  height50: {
    height: CONSTANTS.Width50,
  },
  height52: {
    height: CONSTANTS.Width52,
  },
  height56: {
    height: CONSTANTS.Width56,
  },
  height60: {
    height: CONSTANTS.Width60,
  },
  height62: {
    height: CONSTANTS.Width62,
  },
  height67: {
    height: CONSTANTS.Width67,
  },
  height64: {
    height: CONSTANTS.Width64,
  },
  height70: {
    height: CONSTANTS.Width70,
  },
  height72: {
    height: CONSTANTS.Width72,
  },
  height76: {
    height: CONSTANTS.Width76,
  },
  height80: {
    height: CONSTANTS.Width80,
  },
  height82: {
    height: CONSTANTS.Width82,
  },
  height84: {
    height: CONSTANTS.Width84,
  },
  height95: {
    height: CONSTANTS.Width95,
  },
  height98: {
    height: CONSTANTS.Width98,
  },
  height100: {
    height: CONSTANTS.Width100,
  },
  height104: {
    height: CONSTANTS.Width104,
  },
  height105: {
    height: CONSTANTS.Width105,
  },
  height117: {
    height: CONSTANTS.Width117,
  },
  height120: {
    height: CONSTANTS.Width120,
  },
  height124: {
    height: CONSTANTS.Width124,
  },
  height126: {
    height: CONSTANTS.Width126,
  },
  height128: {
    height: CONSTANTS.Width128,
  },
  height130: {
    height: CONSTANTS.Width130,
  },
  height140: {
    height: CONSTANTS.Width140,
  },
  height144: {
    height: CONSTANTS.Width144,
  },
  height164: {
    height: CONSTANTS.Width164,
  },
  height169: {
    height: CONSTANTS.Width169,
  },
  height141: {
    height: CONSTANTS.Width141,
  },
  height146: {
    height: CONSTANTS.Width146,
  },
  height148: {
    height: CONSTANTS.Width148,
  },
  height152: {
    height: CONSTANTS.Width152,
  },
  height153: {
    height: CONSTANTS.Width153,
  },
  height172: {
    height: CONSTANTS.Width172,
  },
  height173: {
    height: CONSTANTS.Width173,
  },
  height174: {
    height: CONSTANTS.Width174,
  },
  height178: {
    height: CONSTANTS.Width178,
  },
  height186: {
    height: CONSTANTS.Width186,
  },
  height180: {
    height: CONSTANTS.Width180,
  },
  height194: {
    height: CONSTANTS.Width194,
  },
  height200: {
    height: CONSTANTS.Width200,
  },
  height208: {
    height: CONSTANTS.Width208,
  },
  height219: {
    height: CONSTANTS.Width219,
  },
  height226: {
    height: CONSTANTS.Width226,
  },
  height231: {
    height: CONSTANTS.Width231,
  },
  height238: {
    height: CONSTANTS.Width238,
  },
  height240: {
    height: CONSTANTS.Width240,
  },
  height245: {
    height: CONSTANTS.Width245,
  },
  height260: {
    height: CONSTANTS.Width260,
  },
  height278: {
    height: CONSTANTS.Width278,
  },
  height282: {
    height: CONSTANTS.Width282,
  },
  height288: {
    height: CONSTANTS.Width288,
  },
  height290: {
    height: CONSTANTS.Width290,
  },
  height322: {
    height: CONSTANTS.Width322,
  },
  height336: {
    height: CONSTANTS.Width336,
  },
  height346: {
    height: CONSTANTS.Width346,
  },
  height360: {
    height: CONSTANTS.Width360,
  },
  height370: {
    height: CONSTANTS.Width370,
  },
  height428: {
    height: CONSTANTS.Width428,
  },
  height445: {
    height: CONSTANTS.Width445,
  },
  height465: {
    height: CONSTANTS.Width465,
  },
  height488: {
    height: CONSTANTS.Width488,
  },
  height495: {
    height: CONSTANTS.Width495,
  },
  height512: {
    height: CONSTANTS.Width512,
  },
  height582: {
    height: CONSTANTS.Width582,
  },

  //vertical heights
  heightVertical250: {
    height: CONSTANTS.Height250,
  },
  heightVertical280: {
    height: CONSTANTS.Height280,
  },
  heightVertical290: {
    height: CONSTANTS.Height290,
  },

  // opacity
  opacity0: {
    opacity: CONSTANTS.opacity0,
  },
  opacity12: {
    opacity: CONSTANTS.opacity12,
  },
  opacity24: {
    opacity: CONSTANTS.opacity24,
  },
  opacity48: {
    opacity: CONSTANTS.opacity48,
  },
  opacity50: {
    opacity: CONSTANTS.opacity50,
  },
  opacity60: {
    opacity: CONSTANTS.opacity60,
  },
  opacity64: {
    opacity: CONSTANTS.opacity64,
  },
  opacity75: {
    opacity: CONSTANTS.opacity75,
  },
  opacity80: {
    opacity: CONSTANTS.opacity80,
  },
  opacity85: {
    opacity: CONSTANTS.opacity85,
  },
  opacity90: {
    opacity: CONSTANTS.opacity90,
  },

  // padding horizontal
  paddingHorizontal4: {
    paddingHorizontal: CONSTANTS.Width4,
  },
  paddingHorizontal6: {
    paddingHorizontal: CONSTANTS.Width6,
  },
  paddingHorizontal7: {
    paddingHorizontal: CONSTANTS.Width7,
  },
  paddingHorizontal8: {
    paddingHorizontal: CONSTANTS.Width8,
  },
  paddingHorizontal9: {
    paddingHorizontal: CONSTANTS.Width9,
  },
  paddingHorizontal10: {
    paddingHorizontal: CONSTANTS.Width10,
  },
  paddingHorizontal12: {
    paddingHorizontal: CONSTANTS.Width12,
  },
  paddingHorizontal16: {
    paddingHorizontal: CONSTANTS.Width16,
  },
  paddingHorizontal18: {
    paddingHorizontal: CONSTANTS.Width18,
  },
  paddingHorizontal20: {
    paddingHorizontal: CONSTANTS.Width20,
  },
  paddingHorizontal24: {
    paddingHorizontal: CONSTANTS.Width24,
  },
  paddingHorizontal26: {
    paddingHorizontal: CONSTANTS.Width26,
  },
  paddingHorizontal28: {
    paddingHorizontal: CONSTANTS.Width28,
  },
  paddingHorizontal30: {
    paddingHorizontal: CONSTANTS.Width30,
  },
  paddingHorizontal32: {
    paddingHorizontal: CONSTANTS.Width32,
  },
  paddingHorizontal38: {
    paddingHorizontal: CONSTANTS.Width38,
  },
  paddingHorizontal45: {
    paddingHorizontal: CONSTANTS.Width45,
  },
  paddingHorizontal48: {
    paddingHorizontal: CONSTANTS.Width48,
  },
  paddingHorizontal56: {
    paddingHorizontal: CONSTANTS.Width56,
  },
  paddingHorizontal58: {
    paddingHorizontal: CONSTANTS.Width58,
  },
  paddingHorizontal64: {
    paddingHorizontal: CONSTANTS.Width64,
  },
  paddingHorizontal68: {
    paddingHorizontal: CONSTANTS.Width68,
  },
  paddingHorizontal85: {
    paddingHorizontal: CONSTANTS.Width85,
  },
  paddingHorizontal92: {
    paddingHorizontal: CONSTANTS.Width92,
  },
  paddingHorizontal96: {
    paddingHorizontal: CONSTANTS.Width96,
  },
  paddingHorizontal106: {
    paddingHorizontal: CONSTANTS.Width106,
  },
  paddingHorizontal118: {
    paddingHorizontal: CONSTANTS.Width118,
  },

  // padding left
  paddingLeft4: {
    paddingLeft: CONSTANTS.Width4,
  },
  paddingLeft8: {
    paddingLeft: CONSTANTS.Width8,
  },
  paddingLeft12: {
    paddingLeft: CONSTANTS.Width12,
  },
  paddingLeft13: {
    paddingLeft: CONSTANTS.Width13,
  },
  paddingLeft16: {
    paddingLeft: CONSTANTS.Width16,
  },
  paddingLeft18: {
    paddingLeft: CONSTANTS.Width18,
  },
  paddingLeft22: {
    paddingLeft: CONSTANTS.Width22,
  },
  paddingLeft24: {
    paddingLeft: CONSTANTS.Width24,
  },
  paddingLeft48: {
    paddingLeft: CONSTANTS.Width48,
  },
  paddingLeft49: {
    paddingLeft: CONSTANTS.Width49,
  },
  paddingLeft78: {
    paddingLeft: CONSTANTS.Width78,
  },
  paddingLeft100: {
    paddingLeft: CONSTANTS.Width100,
  },
  paddingLeft242: {
    paddingLeft: CONSTANTS.Width242,
  },

  // padding right
  paddingRight2: {
    paddingRight: CONSTANTS.Width2,
  },
  paddingRight4: {
    paddingRight: CONSTANTS.Width4,
  },
  paddingRight6: {
    paddingRight: CONSTANTS.Width6,
  },
  paddingRight8: {
    paddingRight: CONSTANTS.Width8,
  },
  paddingRight10: {
    paddingRight: CONSTANTS.Width10,
  },
  paddingRight16: {
    paddingRight: CONSTANTS.Width16,
  },
  paddingRight24: {
    paddingRight: CONSTANTS.Width24,
  },
  paddingRight28: {
    paddingRight: CONSTANTS.Width28,
  },
  paddingRight30: {
    paddingRight: CONSTANTS.Width30,
  },

  // padding vertical
  paddingVertical2: {
    paddingVertical: CONSTANTS.Width2,
  },
  paddingVertical4: {
    paddingVertical: CONSTANTS.Width4,
  },
  paddingVertical5: {
    paddingVertical: CONSTANTS.Width5,
  },
  paddingVertical6: {
    paddingVertical: CONSTANTS.Width6,
  },
  paddingVertical7: {
    paddingVertical: CONSTANTS.Width7,
  },
  paddingVertical8: {
    paddingVertical: CONSTANTS.Width8,
  },
  paddingVertical10: {
    paddingVertical: CONSTANTS.Width10,
  },
  paddingVertical12: {
    paddingVertical: CONSTANTS.Width12,
  },
  paddingVertical14: {
    paddingVertical: CONSTANTS.Width14,
  },
  paddingVertical16: {
    paddingVertical: CONSTANTS.Width16,
  },
  paddingVertical18: {
    paddingVertical: CONSTANTS.Width18,
  },
  paddingVertical19: {
    paddingVertical: CONSTANTS.Width19,
  },
  paddingVertical20: {
    paddingVertical: CONSTANTS.Width20,
  },
  paddingVertical22: {
    paddingVertical: CONSTANTS.Width22,
  },
  paddingVertical24: {
    paddingVertical: CONSTANTS.Width24,
  },
  paddingVertical70: {
    paddingVertical: CONSTANTS.Width70,
  },


  // padding
  padding0: {
    padding: 0,
  },
  padding1: {
    padding: CONSTANTS.Width1,
  },
  padding2: {
    padding: CONSTANTS.Width2,
  },
  padding4: {
    padding: CONSTANTS.Width4,
  },
  padding7: {
    padding: CONSTANTS.Width7,
  },
  padding8: {
    padding: CONSTANTS.Width8,
  },
  padding9: {
    padding: CONSTANTS.Width9,
  },
  padding10: {
    padding: CONSTANTS.Width10,
  },
  padding12: {
    padding: CONSTANTS.Width12,
  },
  padding14: {
    padding: CONSTANTS.Width14,
  },
  padding16: {
    padding: CONSTANTS.Width16,
  },
  padding20: {
    padding: CONSTANTS.Width20,
  },
  padding24: {
    padding: CONSTANTS.Width24,
  },

  // padding bottom
  paddingBottom2: {
    paddingBottom: CONSTANTS.Width2,
  },

  // border radius
  borderRadius2: {
    borderRadius: CONSTANTS.Width2,
  },
  borderRadius4: {
    borderRadius: CONSTANTS.Width4,
  },
  borderRadius5: {
    borderRadius: CONSTANTS.Width5,
  },
  borderRadius6: {
    borderRadius: CONSTANTS.Width6,
  },
  borderRadius8: {
    borderRadius: CONSTANTS.Width8,
  },
  borderRadius10: {
    borderRadius: CONSTANTS.Width10,
  },
  borderRadius12: {
    borderRadius: CONSTANTS.Width12,
  },
  borderRadius13: {
    borderRadius: CONSTANTS.Width13,
  },
  borderRadius15: {
    borderRadius: CONSTANTS.Width15,
  },
  borderRadius16: {
    borderRadius: CONSTANTS.Width16,
  },
  borderRadius18: {
    borderRadius: CONSTANTS.Width18,
  },
  borderRadius20: {
    borderRadius: CONSTANTS.Width20,
  },
  borderRadius30: {
    borderRadius: CONSTANTS.Width30,
  },
  borderRadius32: {
    borderRadius: CONSTANTS.Width32,
  },
  borderRadius100: {
    borderRadius: CONSTANTS.Width100,
  },
  borderTopLeftRadius16: {
    borderTopLeftRadius: CONSTANTS.Width16,
  },
  borderTopRightRadius16: {
    borderTopRightRadius: CONSTANTS.Width16,
  },
  borderBottomRightRadius16: {
    borderBottomRightRadius: CONSTANTS.Width16,
  },
  borderBottomLeftRadius16: {
    borderBottomLeftRadius: CONSTANTS.Width16,
  },
  borderTopRightRadius8: {
    borderTopRightRadius: CONSTANTS.Width8,
  },
  borderTopLeftRadius8: {
    borderTopLeftRadius: CONSTANTS.Width8,
  },
  borderBottomLeftRadius8: {
    borderBottomLeftRadius: CONSTANTS.Width8,
  },
  borderBottomRightRadius8: {
    borderBottomRightRadius: CONSTANTS.Width8,
  },

  maxWidth65: {
    maxWidth: CONSTANTS.Width65,
  },
  maxWidth114: {
    maxWidth: CONSTANTS.Width114,
  },
  maxHeightFull95: {
    maxHeight: CONSTANTS.FullHeigt95,
  },
  maxHeightFull70: {
    maxHeight: CONSTANTS.FullHeigt70,
  },
  maxHeightFull75: {
    maxHeight: CONSTANTS.FullHeigt75,
  },

  // right
  right16: {
    right: CONSTANTS.Width16,
  },

  // bottom
  bottom5: {
    bottom: CONSTANTS.Width5,
  },
  bottom7: {
    bottom: CONSTANTS.Width7,
  },
  bottom8: {
    bottom: CONSTANTS.Width8,
  },
  bottom15: {
    bottom: CONSTANTS.Width15,
  },
  bottom16: {
    bottom: CONSTANTS.Width16,
  },
  bottom30: {
    bottom: CONSTANTS.Width30,
  },
  bottom75: {
    bottom: CONSTANTS.Width75,
  },

  // height on height dimension
  heightOnDeviceHeight256: {
    height: CONSTANTS.Height * (256 / 760),
  },
  marginTopOnHeight110: {
    marginTop: CONSTANTS.Height * (110 / 760),
  },
  right0: {
    right: 0,
  },
  right_10: {
    right: CONSTANTS.Width10 * -1,
  },
  topMinus4: {
    top: -(CONSTANTS.Width4),
  },
  top8: {
    top: CONSTANTS.Width8,
  },
  top10: {
    top: CONSTANTS.Width10
  },
  top14: {
    top: CONSTANTS.Width14
  },
  top16: {
    top: CONSTANTS.Width16,
  },
  top20: {
    top: CONSTANTS.Width20
  },
  right8: {
    right: CONSTANTS.Width8,
  },
  minWidth20: {
    minWidth: CONSTANTS.Width20,
  },
  minWidth104: {
    minWidth: CONSTANTS.Width104,
  },
  minWidthFull33: {
    minWidth: CONSTANTS.FullWidth33,
  },
  minWidthFull70: {
    minWidth: CONSTANTS.FullWidth70,
  },
  minWidth110: {
    minWidth: CONSTANTS.Width110,
  },
  right24: {
    right: CONSTANTS.Width24
  },
  top24: {
    top: CONSTANTS.Width24
  },
  topMinus14: {
    top: CONSTANTS.WidthMinus14
  },
  topMinus24: {
    top: CONSTANTS.WidthMinus24
  },
  bottom12: {
    bottom: CONSTANTS.Width12
  },
  bottom24: {
    bottom: CONSTANTS.Width24
  },
  left0: {
    left: 0
  },
  left12: {
    left: CONSTANTS.Width12
  },
  left16: {
    left: CONSTANTS.Width16
  }
});
