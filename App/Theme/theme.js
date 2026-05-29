/*
 *   File : theme.js
 *   Author URI : https://evoqins.com
 *   Description : common file for styles
 *   Integrations : null
 *   Version : v1.1
 */

import { StyleSheet } from 'react-native';

// manual imports
import CONSTANTS from './constants';
import BASE from './base';

export default StyleSheet.create({
    container: {
        ...BASE.flexOne,
        ...BASE.backgroundColorWhite,
    },
    flexOne: {
        ...BASE.flexOne,
    },
    flexTwo: {
        ...BASE.flexTwo,
    },
    flexThree: {
        ...BASE.flexThree,
    },
    flex10: {
        ...BASE.flex10,
    },
    flex20: {
        ...BASE.flex20,
    },
    flex30: {
        ...BASE.flex30,
    },
    flex40: {
        ...BASE.flex40,
    },
    flex50: {
        ...BASE.flex50,
    },
    flex60: {
        ...BASE.flex60,
    },
    flex70: {
        ...BASE.flex70,
    },
    flex80: {
        ...BASE.flex80,
    },
    flex90: {
        ...BASE.flex90,
    },
    flexGrowOne: {
        ...BASE.flexGrowOne,
    },
    flexShrink: {
        ...BASE.flexShrink,
    },
    row: {
        ...BASE.row,
    },
    rowSpaceCenter: {
        ...BASE.row,
        ...BASE.spaceBetween,
        ...BASE.alignItemsCenter
    },
    rowSpace: {
        ...BASE.row,
        ...BASE.spaceBetween,
    },
    rowCenter: {
        ...BASE.row,
        ...BASE.alignItemsCenter
    },
    column: {
        ...BASE.column,
    },
    columnReverse: {
        ...BASE.columnReverse,
    },
    flexWrap: {
        ...BASE.flexWrap,
    },

    positionAbsoluteBottom: {
        ...BASE.positionAbsoluteBottom,
    },

    fullWidth: {
        ...BASE.fullWidth,
    },
    fullWidth48: {
        ...BASE.fullWidth48,
    },
    fullWidth50: {
        ...BASE.fullWidth50,
    },
    fullWidth55: {
        ...BASE.fullWidth55,
    },
    fullWidth70: {
        ...BASE.fullWidth70,
    },
    fullWidth80: {
        ...BASE.fullWidth80,
    },
    fullWidth90: {
        ...BASE.fullWidth90,
    },
    fullHeight: {
        ...BASE.fullHeight,
    },
    fullHeight90: {
        ...BASE.fullHeight90,
    },
    fullHeight80: {
        ...BASE.fullHeight80,
    },
    fullHeight70: {
        ...BASE.fullHeight70,
    },
    fullHeight60: {
        ...BASE.fullHeight60,
    },
    fullHeight50: {
        ...BASE.fullHeight50,
    },

    spaceBetween: {
        ...BASE.spaceBetween,
    },
    width: {
        ...BASE.width,
    },
    justifyCenter: {
        ...BASE.justifyCenter,
    },
    spaceAround: {
        ...BASE.spaceAround,
    },
    alignItemsCenter: {
        ...BASE.alignItemsCenter,
    },
    alignItemsFlexStart: {
        ...BASE.alignItemsFlexStart,
    },
    alignItemsFlexEnd: {
        ...BASE.alignItemsFlexEnd,
    },
    alignContentStart: {
        ...BASE.alignContentStart,
    },
    alignContentCenter: {
        ...BASE.alignContentCenter,
    },
    textAlignCenter: {
        ...BASE.textAlignCenter,
    },
    textAlignFlexEnd: {
        ...BASE.textAlignFlexEnd,
    },
    textAlignRight: {
        ...BASE.textAlignRight,
    },
    textAlignLeft: {
        ...BASE.textAlignLeft,
    },
    alignSelfCenter: {
        ...BASE.alignSelfCenter,
    },
    alignSelfFlexStart: {
        ...BASE.alignSelfFlexStart,
    },
    alignSelfFlexEnd: {
        ...BASE.alignSelfFlexEnd,
    },
    justifyFlexEnd: {
        ...BASE.justifyFlexEnd,
    },
    justifyFlexStart: {
        ...BASE.justifyFlexStart,
    },
    center: {
        ...BASE.center,
    },
    overFlow: {
        ...BASE.overFlow,
    },
    overFlowVisible: {
        ...BASE.overFlowVisible,
    },
    activeZindex: {
        ...BASE.activeZindex,
    },
    zeroZindex: {
        ...BASE.zeroZindex,
    },
    zeroZindex1: {
        ...BASE.zeroZindex1,
    },
    underLine: {
        ...BASE.underLine,
    },
    textUppercase: {
        ...BASE.textUppercase,
    },
    borderDash: {
        ...BASE.borderDash,
    },
    dottedBorder: {
        ...BASE.dottedBorder,
    },
    solidBorder: {
        ...BASE.solidBorder,
    },
    borderLeftColorRed: {
        ...BASE.borderLeftColorRed,
    },
    borderLeftColorErrRed: {
        ...BASE.borderLeftColorErrRed,
    },
    borderLeftColorGreen: {
        ...BASE.borderLeftColorGreen,
    },
    borderLeftColorSuccessGreen: {
        ...BASE.borderLeftColorSuccessGreen,
    },
    borderLeftColorPrimary: {
        ...BASE.borderLeftColorPrimary,
    },
    borderLeftColorSoftPeachGrey: {
        ...BASE.borderLeftColorSoftPeachGrey,
    },
    borderTriangleColorTransparent: {
        ...BASE.borderLeftColorTransparent,
        ...BASE.borderRightColorTransparent
    },

    transForm180: {
        transform: [{ rotate: '180deg' }],
    },
    transForm90: {
        transform: [{ rotate: '90deg' }],
    },
    transForm270: {
        transform: [{ rotate: '270deg' }],
    },
    transForm45: {
        transform: [{ rotate: '45deg' }],
    },

    // position
    position: {
        ...BASE.position,
    },

    // fonts
    catamaranThin: {
        ...BASE.CatamaranThin,
    },
    catamaranLight: {
        ...BASE.CatamaranLight,
    },
    catamaranRegular: {
        ...BASE.CatamaranRegular,
    },
    catamaranRegularItalic: {
        ...BASE.CatamaranRegularItalic,
    },
    catamaranMedium: {
        ...BASE.CatamaranMedium,
    },
    catamaranSemiBold: {
        ...BASE.CatamaranSemiBold,
    },
    catamaranBold: {
        ...BASE.CatamaranBold,
    },
    catamaranExtraBold: {
        ...BASE.CatamaranExtraBold,
    },


    manropeRegular: {
        ...BASE.ManropeRegular
    },
    manropeMedium: {
        ...BASE.ManropeMedium
    },
    manropeSemiBold: {
        ...BASE.ManropeSemiBold
    },
    manropeBold: {
        ...BASE.ManropeBold
    },
    manropeItalic: {
        ...BASE.ManropeItalic
    },

    // background Color
    backgroundColorModal: {
        ...BASE.backgroundColorModal,
    },
    backgroundColorBlackGradient: {
        ...BASE.backgroundColorBlackGradient,
    },
    backgroundColorGradientGreen: {
        ...BASE.backgroundColorGradientGreen,
    },
    backgroundColorWhite: {
        ...BASE.backgroundColorWhite,
    },
    backgroundColorDarkerGreen: {
        ...BASE.backgroundColorDarkerGreen,
    },
    backgroundColorWhiteSmoke: {
        ...BASE.backgroundColorWhiteSmoke,
    },
    backgroundColorLightCream: {
        ...BASE.backgroundColorLightCream,
    },
    backgroundColorLightishGreen: {
        ...BASE.backgroundColorLightishGreen,
    },
    backgroundColorWhiteOut: {
        ...BASE.backgroundColorWhiteOut,
    },
    backgroundColorGreyWhite: {
        ...BASE.backgroundColorGreyWhite,
    },
    backgroundColorSnowSolid: {
        ...BASE.backgroundColorSnowSolid,
    },
    backgroundColorPrimary: {
        ...BASE.backgroundColorPrimary,
    },
    backgroundColorGreen: {
        ...BASE.backgroundColorGreen,
    },
    backgroundColorButton: {
        ...BASE.backgroundColorButton
    },
    backgroundColorTealBlue: {
        ...BASE.backgroundColorTealBlue
    },
    backgroundColoreElfGreen: {
        ...BASE.backgroundColorElfGreen
    },
    backgroundColorPeriwinkle: {
        ...BASE.backgroundColorPeriwinkle,
    },
    backgroundColorDarkishGrey: {
        ...BASE.backgroundColorDarkishGrey,
    },
    backgroundColorSecondary: {
        ...BASE.backgroundColorSecondary,
    },
    backgroundColorChartGreen: {
        ...BASE.backgroundColorChartGreen,
    },
    backgroundColorOrange: {
        ...BASE.backgroundColorOrange,
    },
    backgroundColorAlertOrangeDull: {
        ...BASE.backgroundColorAlertOrangeDull,
    },
    backgroundColorAquaGreen: {
        ...BASE.backgroundColorAquaGreen,
    },
    backgroundColorLiteLightGreyish: {
        ...BASE.backgroundColorLiteLightGreyish,
    },
    backgroundColorLiteDarkGreyish: {
        ...BASE.backgroundColorLiteDarkGreyish,
    },
    backgroundColorLiteGrey: {
        ...BASE.backgroundColorLiteGrey,
    },
    backgroundColorAliceBlue: {
        ...BASE.backgroundColorAliceBlue,
    },
    backgroundColorLavender: {
        ...BASE.backgroundColorLavender,
    },
    backgroundColorLightBlue: {
        ...BASE.backgroundColorLightBlue,
    },
    backgroundColorLightGreyBlue: {
        ...BASE.backgroundColorLightGreyBlue,
    },
    backgroundColorGreyGradient: {
        ...BASE.backgroundColorGreyGradient,
    },
    backgroundColorZircon: {
        ...BASE.backgroundColorZircon,
    },
    backgroundColorRed: {
        ...BASE.backgroundColorRed,
    },
    backgroundColorPastleYellow: {
        ...BASE.backgroundColorPastleYellow,
    },
    backgroundColorPastleGreen: {
        ...BASE.backgroundColorPastleGreen,
    },
    backgroundColorSailBlue: {
        ...BASE.backgroundColorSailBlue
    },
    backgroundColorPurple: {
        ...BASE.backgroundColorPurple,
    },
    backgroundColorCrayolaGreen: {
        ...BASE.backgroundColorCrayolaGreen,
    },
    backgroundColorCream: {
        ...BASE.backgroundColorCream,
    },
    backgroundColorRoseRed: {
        ...BASE.backgroundColorRoseRed
    },
    backgroundColorLavenderBlue: {
        ...BASE.backgroundColorLavenderBlue,
    },
    backgroundColorLavenderLightBlue: {
        ...BASE.backgroundColorLavenderLightBlue,
    },
    backgroundColorLavenderBlush: {
        ...BASE.backgroundColorLavenderBlush,
    },
    backgroundColorGhostWhite: {
        ...BASE.backgroundColorGhostWhite,
    },
    backgroundColorVistaWhite: {
        ...BASE.backgroundColorVistaWhite,
    },
    backgroundColorGainsBoro: {
        ...BASE.backgroundColorGainsBoro,
    },
    backgroundColorLightSilver: {
        ...BASE.backgroundColorLightSilver,
    },
    backgroundColorSoftPeachGrey: {
        ...BASE.backgroundColorSoftPeachGrey,
    },
    backgroundColorCyanGreen: {
        ...BASE.backgroundColorCyanGreen
    },
    backgroundColorLiteBlue: {
        ...BASE.backgroundColorLiteBlue
    },
    backgroundColorMaximumBluePurple: {
        ...BASE.backgroundColorMaximumBluePurple
    },
    backgroundColorQuickSilver: {
        ...BASE.backgroundColorQuickSilver
    },
    backgroundColorBlueKoi: {
        ...BASE.backgroundColorBlueKoi
    },
    backgroundColorUfoGreen: {
        ...BASE.backgroundColorUfoGreen,
    },
    backgroundColorSuccessGreen: {
        ...BASE.backgroundColorSuccessGreen,
    },
    backgroundColorChiliPepper: {
        ...BASE.backgroundColorChiliPepper
    },


    // font weights
    fontWeight500: {
        ...BASE.fontWeight500,
    },

    // font size
    fontSize8: {
        ...BASE.fontSize8,
    },
    fontSize9: {
        ...BASE.fontSize9,
    },
    fontSize10: {
        ...BASE.fontSize10,
    },
    fontSize11: {
        ...BASE.fontSize11,
    },
    fontSize12: {
        ...BASE.fontSize12,
    },
    fontSize14: {
        ...BASE.fontSize14,
    },
    fontSize16: {
        ...BASE.fontSize16,
    },
    fontSize18: {
        ...BASE.fontSize18,
    },
    fontSize20: {
        ...BASE.fontSize20,
    },
    fontSize22: {
        ...BASE.fontSize22,
    },
    fontSize24: {
        ...BASE.fontSize24,
    },
    fontSize32: {
        ...BASE.fontSize32,
    },

    backgroundColorViolet: {
        ...BASE.backgroundColorViolet,
    },
    backgroundColorHawkesBlue: {
        ...BASE.backgroundColorHawkesBlue,
    },
    backgroundColorPiggyPink: {
        ...BASE.backgroundColorPiggyPink,
    },
    backgroundColorErrRed: {
        ...BASE.backgroundColorErrRed,
    },
    backgroundColorVeryLightPink: {
        ...BASE.backgroundColorVeryLightPink,
    },
    backgroundColorElectricViolet: {
        ...BASE.backgroundColorElectricViolet,
    },
    backgroundColorElectricVioletLite: {
        ...BASE.backgroundColorElectricVioletLite,
    },
    backgroundColorHaiti: {
        ...BASE.backgroundColorHaiti,
    },
    backgroundColorBlur: {
        ...BASE.backgroundColorBlur,
    },
    backgroundColorBlack: {
        ...BASE.backgroundColorBlack,
    },
    backgroundColorDarkerishGrey: {
        ...BASE.backgroundColorDarkerishGrey,
    },
    backgroundColorRaisinBlack: {
        ...BASE.backgroundColorRaisinBlack,
    },
    backgroundColorTopaz: {
        ...BASE.backgroundColorTopaz,
    },
    backgroundColorBitterSweet: {
        ...BASE.backgroundColorBitterSweet,
    },
    backgroundColorVodkaViolet: {
        ...BASE.backgroundColorVodkaViolet
    },
    backgroundColorCrayolaPeriwinkl: {
        ...BASE.backgroundColorCrayolaPeriwinkl
    },
    backgroundColorCornflowerBlue: {
        ...BASE.backgroundColorCornflowerBlue,
    },
    backgroundCarouselBlue: {
        ...BASE.backgroundCarouselBlue,
    },
    backgroundTransparent: {
        backgroundColor: 'rgba(0,0,0,0.6)'
    },



    opacityDisable: {
        ...BASE.opacityDisable
    },

    // line height
    lineHeight12: {
        ...BASE.lineHeight12,
    },
    lineHeight14: {
        ...BASE.lineHeight14,
    },
    lineHeight15: {
        ...BASE.lineHeight15,
    },
    lineHeight17: {
        ...BASE.lineHeight17,
    },
    lineHeight18: {
        ...BASE.lineHeight18,
    },
    lineHeight19: {
        ...BASE.lineHeight19,
    },
    lineHeight20: {
        ...BASE.lineHeight20,
    },
    lineHeight21: {
        ...BASE.lineHeight21,
    },
    lineHeight22: {
        ...BASE.lineHeight22,
    },
    lineHeight23: {
        ...BASE.lineHeight23,
    },
    lineHeight24: {
        ...BASE.lineHeight24,
    },
    lineHeight25: {
        ...BASE.lineHeight25,
    },
    lineHeight26: {
        ...BASE.lineHeight26,
    },
    lineHeight29: {
        ...BASE.lineHeight29,
    },
    lineHeight30: {
        ...BASE.lineHeight30,
    },
    lineHeight32: {
        ...BASE.lineHeight32,
    },
    lineHeight48: {
        ...BASE.lineHeight48,
    },


    // border width
    borderWidth4: {
        ...BASE.borderWidth4,
    },
    borderWidth3: {
        ...BASE.borderWidth3,
    },
    borderWidth2: {
        ...BASE.borderWidth2,
    },
    borderWidth1: {
        ...BASE.borderWidth1,
    },
    borderWidth0: {
        ...BASE.borderWidth0,
    },

    //

    // border bottom width
    borderBottomWidth1: {
        ...BASE.borderBottomWidth1,
    },
    borderBottomWidth2: {
        ...BASE.borderBottomWidth2,
    },
    borderRightWidth1: {
        ...BASE.borderRightWidth1,
    },
    borderRightColorTopaz: {
        ...BASE.borderRightColorTopaz,
    },
    borderTopWidth1: {
        ...BASE.borderTopWidth1,
    },
    borderTopWidth2: {
        ...BASE.borderTopWidth2,
    },
    borderTopWidth3: {
        ...BASE.borderTopWidth3,
    },
    borderLeftWidth1: {
        ...BASE.borderLeftWidth1,
    },
    borderLeftBottomWidth1: {
        ...BASE.borderLeftWidth1,
        ...BASE.borderBottomWidth1
    },
    borderLeftWidth2: {
        ...BASE.borderLeftWidth2,
    },
    borderTriangleWidth: {
        ...BASE.borderLeftWidth3,
        ...BASE.borderRightWidth3,
        ...BASE.borderBottomWidth6
    },

    // border Color
    borderColorPrimary: {
        ...BASE.borderColorPrimary,
    },
    borderColorGeyser: {
        ...BASE.borderColorGeyser,
    },
    borderColorQuickSilver: {
        ...BASE.borderColorQuickSilver,
    },
    borderColorButton: {
        ...BASE.borderColorButton,
    },
    borderColorSoftPeachGrey: {
        ...BASE.borderColorSoftPeachGrey,
    },
    borderColorLiteLightGreyish: {
        ...BASE.borderColorLiteLightGreyish,
    },
    borderColorLiteDarkGreyish: {
        ...BASE.borderColorLiteDarkGreyish,
    },
    borderColorLiteGrey: {
        ...BASE.borderColorLiteGrey,
    },
    borderColorSoftLiteGrey: {
        ...BASE.borderColorSoftLiteGrey,
    },
    borderColorGhostWhite: {
        ...BASE.borderColorGhostWhite
    },
    borderColorGreyishWhite: {
        ...BASE.borderColorGreyishWhite
    },
    borderColorWhite: {
        ...BASE.borderColorWhite
    },
    borderColorGreyWhite: {
        ...BASE.borderColorGreyWhite
    },
    borderColorBrightGrey: {
        ...BASE.borderColorBrightGrey
    },
    borderColorDarkerishGrey: {
        ...BASE.borderColorDarkerishGrey
    },
    borderColorPaleGrey: {
        ...BASE.borderColorPaleGrey
    },
    borderColorBlack: {
        ...BASE.borderColorBlack
    },
    borderColorBlackTheme: {
        ...BASE.borderColorBlackTheme
    },
    borderColorGrey77: {
        ...BASE.borderColorGrey77
    },
    borderColorSuccessGreen: {
        ...BASE.borderColorSuccessGreen
    },
    borderColorLavenderLightBlue: {
        ...BASE.borderColorLavenderLightBlue
    },
    borderColorLiteRed: {
        ...BASE.borderColorLiteRed
    },
    borderColorRed: {
        ...BASE.borderColorRed,
    },
    borderColorErrorRed: {
        ...BASE.borderColorErrorRed,
    },
    borderColorLight_Greyish: {
        ...BASE.borderColorLightGreyish,
    },
    borderColorLustRed: {
        ...BASE.borderColorLustRed,
    },
    borderColorSecondary: {
        ...BASE.borderColorSecondary,
    },
    borderBottomColorRaisinBlack: {
        ...BASE.borderBottomColorRaisinBlack,
    },
    borderBottomColorGrey: {
        ...BASE.borderBottomColorGrey
    },
    borderBottomColorPrimary: {
        ...BASE.borderBottomColorPrimary
    },
    borderBottomColorBrightGrey: {
        ...BASE.borderBottomColorBrightGrey
    },
    borderBottomColorSoftPeachGrey: {
        ...BASE.borderBottomColorSoftPeachGrey
    },

    // letter spacing
    letterSpacingNormal: {
        ...BASE.letterSpacingNormal,
    },
    letterSpacing: {
        ...BASE.letterSpacing,
    },
    letterSpacingHalf: {
        ...BASE.letterSpacingHalf,
    },

    // color
    colorPrimary: {
        ...BASE.colorPrimary
    },
    colorButton: {
        ...BASE.colorButton
    },
    colorSecondary: {
        ...BASE.colorSecondary
    },
    colorSilverFoil: {
        ...BASE.colorSilverFoil
    },
    colorRed: {
        ...BASE.colorRed,
    },
    colorErrorRed: {
        ...BASE.colorErrorRed,
    },
    colorDarkerGrey: {
        ...BASE.colorDarkerGrey,
    },
    colorGoldFoil: {
        ...BASE.colorGoldFoil
    },
    colorFoilGreen: {
        ...BASE.colorFoilGreen
    },
    colorGreyWhite: {
        ...BASE.colorGreyWhite
    },
    colorLinkBlue: {
        ...BASE.colorLinkBlue,
    },
    colorWhite: {
        ...BASE.colorWhite,
    },
    colorGreen: {
        ...BASE.colorGreen,
    },
    colorFerrariRed: {
        ...BASE.colorFerrariRed
    },
    colorBlack: {
        ...BASE.colorBlack,
    },
    colorBlackTheme: {
        ...BASE.colorBlackTheme,
    },
    colorLightishBlack: {
        ...BASE.colorLightishBlack,
    },
    colorLightBlack: {
        ...BASE.colorLightBlack,
    },
    colorSpanishGrey: {
        ...BASE.colorSpanishGrey,
    },
    colorSmokeyGrey: {
        ...BASE.colorSmokeyGrey,
    },
    colorRaisinBlack: {
        ...BASE.colorRaisinBlack,
    },
      colorOuterSpace: {
        ...BASE.colorOuterSpace,
    },
    colorFadedBlack: {
        ...BASE.colorFadedBlack,
    },
    colorLightSilver: {
        ...BASE.colorLightSilver,
    },
    colorArgent: {
        ...BASE.colorArgent,
    },
    colorAliceBlue: {
        ...BASE.colorAliceBlue,
    },
    colorAlertOrange: {
        ...BASE.colorAlertOrange,
    },
    colorUltraMarineBlue: {
        ...BASE.colorUltraMarineBlue,
    },
    colorCrayolaGreen: {
        ...BASE.colorCrayolaGreen,
    },
    colorAquaGreen: {
        ...BASE.colorAquaGreen,
    },
    colorPastleGreen: {
        ...BASE.colorPastleGreen,
    },
    colorSuccessGreen: {
        ...BASE.colorSuccessGreen,
    },
    colorDavysGrey: {
        ...BASE.colorDavysGrey,
    },
    colorGunSmokeGrey: {
        ...BASE.colorGunSmokeGrey,
    },
    colorBlackishLight: {
        ...BASE.colorBlackishLight,
    },
    colorSecondaryGrey: {
        ...BASE.colorSecondaryGrey,
    },
    colorNightBlack: {
        ...BASE.colorNightBlack,
    },
    colorLiteLightGrey: {
        ...BASE.colorLiteLightGrey,
    },
    colorGeyserGrey: {
        ...BASE.colorGeyserGrey,
    },
    colorCarbonGrey: {
        ...BASE.colorCarbonGrey,
    },
    colorQuartzBlack: {
        ...BASE.colorQuartzBlack,
    },
      colorDarkQuartz: {
        ...BASE.colorDarkQuartz,
    },
    colorPrimary: {
        ...BASE.colorPrimary,
    },
    colorBlackOvile: {
        ...BASE.colorBlackOvile,
    },
    colorEgyptianBlue: {
        ...BASE.colorEgyptianBlue,
    },
    colorSonicSilver: {
        ...BASE.colorSonicSilver,
    },
    colorBitterSweet: {
        ...BASE.colorBitterSweet,
    },
    colorSpunPearl: {
        ...BASE.colorSpunPearl,
    },
    colorOliveBlack: {
        ...BASE.colorOliveBlack,
    },
    colorDixie: {
        ...BASE.colorDixie,
    },
    colorDeepGreen: {
        ...BASE.colorDeepGreen,
    },
    colorMediumSpringGreen: {
        ...BASE.colorMediumSpringGreen
    },
    colorStatusGreen: {
        ...BASE.colorStatusGreen
    },
    colorGhostWhite: {
        ...BASE.colorGhostWhite
    },
    colorMediumSlateBlue: {
        ...BASE.colorMediumSlateBlue,
    },
    colorDarkGrey: {
        ...BASE.colorDarkGrey
    },
    colorLiteGrey: {
        ...BASE.colorLiteGrey
    },
    colorTaupeGray: {
        ...BASE.colorTaupeGray
    },
    colorGraniteGray: {
        ...BASE.colorGraniteGray,
    },
    colorTrout: {
        ...BASE.colorTrout
    },
    colorEucalyptus: {
        ...BASE.colorEucalyptus,
    },
    colorFireOpal: {
        ...BASE.colorFireOpal,
    },
    colorJuneBud: {
        ...BASE.colorJuneBud,
    },
    colorCornflowerBlue: {
        ...BASE.colorCornflowerBlue
    },
    colorBlue: {
        ...BASE.colorBlue
    },
    colorCorpusTextErr: {
        ...BASE.colorCorpusTextErr
    },
    colorOceanDarkBlue: {
        ...BASE.colorOceanDarkBlue
    },
    colorVividBlue: {
        ...BASE.colorVividBlue
    },

    //complete margin
    margin6: {
        ...BASE.margin6
    },
    margin8: {
        ...BASE.margin8
    },
    margin16: {
        ...BASE.margin16
    },
    margin20: {
        ...BASE.margin20
    },
    // margin top
    // marginTopMinus128:{
    // 	...BASE.marginTopMinus128
    // },
    // marginTopMinus136:{
    // 	...BASE.marginTopMinus136
    // },
    marginBottomMinus4: {
        ...BASE.marginBottomMinus4
    },
    marginBottomMinus5: {
        ...BASE.marginBottomMinus5
    },
    marginBottomMinus6: {
        ...BASE.marginBottomMinus6
    },
    marginBottomMinus8: {
        ...BASE.marginBottomMinus8
    },
    marginBottomMinus10: {
        ...BASE.marginBottomMinus10
    },

    marginRightMinus4: {
        ...BASE.marginRightMinus4
    },
    marginRightMinus10: {
        ...BASE.marginRightMinus10
    },


    marginLeftMinus10: {
        ...BASE.marginLeftMinus10
    },


    marginTopMinus2: {
        ...BASE.marginTopMinus2
    },
    marginTopMinus4: {
        ...BASE.marginTopMinus4
    },
    marginTopMinus5: {
        ...BASE.marginTopMinus5
    },
    marginTopMinus6: {
        ...BASE.marginTopMinus6
    },
    marginTopMinus8: {
        ...BASE.marginTopMinus8
    },
    marginTopMinus10: {
        ...BASE.marginTopMinus10
    },
    marginTopMinus12: {
        ...BASE.marginTopMinus12
    },
    marginTopMinus16: {
        ...BASE.marginTopMinus16
    },
    marginTopMinus14: {
        ...BASE.marginTopMinus14
    },
    marginTopMinus20: {
        ...BASE.marginTopMinus20
    },
    marginTopMinus24: {
        ...BASE.marginTopMinus24
    },
    marginTopMinus36: {
        ...BASE.marginTopMinus36
    },
    marginTopMinus40: {
        ...BASE.marginTopMinus40
    },
    marginTopMinus56: {
        ...BASE.marginTopMinus56
    },
    marginTopMinus89: {
        ...BASE.marginTopMinus89
    },
    marginTopMinus96: {
        ...BASE.marginTopMinus96
    },
    marginTopMinus120: {
        ...BASE.marginTopMinus120
    },
    marginTopMinus150: {
        ...BASE.marginTopMinus150
    },
    marginTopMinus175: {
        ...BASE.marginTopMinus175
    },
    marginTop2: {
        ...BASE.marginTop2,
    },
    marginTop4: {
        ...BASE.marginTop4,
    },
    marginTop5: {
        ...BASE.marginTop5,
    },
    marginTop6: {
        ...BASE.marginTop6,
    },
    marginTop7: {
        ...BASE.marginTop7,
    },
    marginTop8: {
        ...BASE.marginTop8,
    },
    paddingTop6: {
        ...BASE.marginTop6,
    },
    paddingTop8: {
        ...BASE.paddingTop8,
    },
    marginTop10: {
        ...BASE.marginTop10,
    },
    marginTop11: {
        ...BASE.marginTop11,
    },
    marginTop12: {
        ...BASE.marginTop12,
    },
    marginTop14: {
        ...BASE.marginTop14,
    },
    marginTop16: {
        ...BASE.marginTop16,
    },
    marginTop18: {
        ...BASE.marginTop18,
    },
    marginTop20: {
        ...BASE.marginTop20,
    },
    marginTop22: {
        ...BASE.marginTop22,
    },
    marginTop24: {
        ...BASE.marginTop24,
    },
    marginTop27: {
        ...BASE.marginTop27,
    },
    marginTop28: {
        ...BASE.marginTop28,
    },
    marginTop30: {
        ...BASE.marginTop30,
    },
    marginTop32: {
        ...BASE.marginTop32,
    },
    marginTop39: {
        ...BASE.marginTop39,
    },
    marginTop40: {
        ...BASE.marginTop40,
    },
    marginTop42: {
        ...BASE.marginTop42,
    },
    marginTop48: {
        ...BASE.marginTop48,
    },
    marginTop56: {
        ...BASE.marginTop56,
    },
    marginTop62: {
        ...BASE.marginTop62,
    },
    marginTop64: {
        ...BASE.marginTop64,
    },
    marginTop70: {
        ...BASE.marginTop70,
    },
    marginTop71: {
        ...BASE.marginTop71,
    },
    marginTop80: {
        ...BASE.marginTop80,
    },
    marginTop90: {
        ...BASE.marginTop90,
    },
    marginTop100: {
        ...BASE.marginTop100,
    },
    marginTop104: {
        ...BASE.marginTop104,
    },
    marginTop136: {
        ...BASE.marginTop136,
    },

    paddingBottom4: {
        ...BASE.paddingBottom4,
    },
    paddingBottom20: {
        ...BASE.paddingBottom20,
    },
    paddingBottom24: {
        ...BASE.paddingBottom24,
    },
    paddingBottom80: {
        ...BASE.paddingBottom80,
    },
    paddingBottom96: {
        ...BASE.paddingBottom96,
    },
    paddingBottom100: {
        ...BASE.paddingBottom100,
    },

    // margin vertical
    marginVerticalMinusHalf: {
        ...BASE.marginVerticalMinusHalf,
    },
    marginVerticalMinus1: {
        ...BASE.marginVerticalMinus1,
    },
    marginVerticalMinus2: {
        ...BASE.marginVerticalMinus2,
    },
    marginVertical8: {
        ...BASE.marginVertical8,
    },
    marginVertical16: {
        ...BASE.marginVertical16,
    },
    marginVertical24: {
        ...BASE.marginVertical24,
    },

    // margin horizontal
    marginHorizontal0: {
        ...BASE.marginHorizontal0
    },
    marginHorizontal10: {
        ...BASE.marginHorizontal10
    },
    marginHorizontal16: {
        ...BASE.marginHorizontal16
    },
    marginHorizontal20: {
        ...BASE.marginHorizontal20
    },

    // marginBottom
    marginBottom2: {
        ...BASE.marginBottom2,
    },
    marginBottom4: {
        ...BASE.marginBottom4,
    },
    marginBottom8: {
        ...BASE.marginBottom8,
    },
    marginBottom10: {
        ...BASE.marginBottom10,
    },
    marginBottom12: {
        ...BASE.marginBottom12,
    },
    marginBottom14: {
        ...BASE.marginBottom14,
    },
    marginBottom16: {
        ...BASE.marginBottom16,
    },
    marginBottom18: {
        ...BASE.marginBottom18,
    },
    marginBottom20: {
        ...BASE.marginBottom20,
    },
    marginBottom24: {
        ...BASE.marginBottom24,
    },
    marginBottom29: {
        ...BASE.marginBottom29,
    },
    marginBottom30: {
        ...BASE.marginBottom30,
    },
    marginBottom32: {
        ...BASE.marginBottom32,
    },
    marginBottom34: {
        ...BASE.marginBottom34,
    },
    marginBottom38: {
        ...BASE.marginBottom38,
    },
    marginBottom40: {
        ...BASE.marginBottom40,
    },
    marginBottom42: {
        ...BASE.marginBottom42,
    },
    marginBottom45: {
        ...BASE.marginBottom45,
    },
    marginBottom56: {
        ...BASE.marginBottom56,
    },
    marginBottom66: {
        ...BASE.marginBottom66,
    },
    marginBottom70: {
        ...BASE.marginBottom70,
    },
    marginBottom73: {
        ...BASE.marginBottom73,
    },
    marginBottom80: {
        ...BASE.marginBottom80,
    },
    marginBottom96: {
        ...BASE.marginBottom96,
    },
    marginBottom110: {
        ...BASE.marginBottom110,
    },
    marginBottom120: {
        ...BASE.marginBottom120,
    },
    marginBottom147: {
        ...BASE.marginBottom147,
    },

    // margin left
    marginLeft1: {
        ...BASE.marginLeft1,
    },
    marginLeft2: {
        ...BASE.marginLeft2,
    },
    marginLeft4: {
        ...BASE.marginLeft4,
    },
    marginLeft5: {
        ...BASE.marginLeft5,
    },
    marginLeft6: {
        ...BASE.marginLeft6,
    },
    marginLeft8: {
        ...BASE.marginLeft8,
    },
    marginLeft10: {
        ...BASE.marginLeft10,
    },
    marginLeft11: {
        ...BASE.marginLeft11,
    },
    marginLeft12: {
        ...BASE.marginLeft12,
    },
    marginLeft14: {
        ...BASE.marginLeft14,
    },
    marginLeft16: {
        ...BASE.marginLeft16,
    },
    marginLeft20: {
        ...BASE.marginLeft20,
    },
    marginLeft22: {
        ...BASE.marginLeft22,
    },
    marginLeft24: {
        ...BASE.marginLeft24,
    },
    marginLeft26: {
        ...BASE.marginLeft26,
    },
    marginLeft27: {
        ...BASE.marginLeft27,
    },
    marginLeft30: {
        ...BASE.marginLeft30,
    },
    marginLeft40: {
        ...BASE.marginLeft40,
    },

    // margin right
    marginRight2: {
        ...BASE.marginRight2,
    },
    marginRight4: {
        ...BASE.marginRight4,
    },
    marginRight5: {
        ...BASE.marginRight5,
    },
    marginRight6: {
        ...BASE.marginRight6,
    },
    marginRight8: {
        ...BASE.marginRight8,
    },
    marginRight10: {
        ...BASE.marginRight10,
    },
    marginRight11: {
        ...BASE.marginRight11,
    },
    marginRight12: {
        ...BASE.marginRight12,
    },
    marginRight14: {
        ...BASE.marginRight14,
    },
    marginRight16: {
        ...BASE.marginRight16,
    },
    marginRight20: {
        ...BASE.marginRight20,
    },
    marginRight24: {
        ...BASE.marginRight24,
    },
    marginRight30: {
        ...BASE.marginRight30,
    },
    marginRight32: {
        ...BASE.marginRight32,
    },
    marginRight40: {
        ...BASE.marginRight40,
    },

    // padding right
    paddingRight20: {
        ...BASE.paddingRight20,
    },
    paddingRight40: {
        ...BASE.paddingRight40,
    },
    paddingRight46: {
        ...BASE.paddingRight46,
    },
    paddingRight60: {
        ...BASE.paddingRight60,
    },
    paddingRight108: {
        ...BASE.paddingRight108
    },
    paddingRight123: {
        ...BASE.paddingRight123,
    },
    paddingRight185: {
        ...BASE.paddingRight185,
    },
    paddingRight230: {
        ...BASE.paddingRight230,
    },

    // padding bottom
    paddingBottom4: {
        ...BASE.paddingBottom4,
    },
    paddingBottom8: {
        ...BASE.paddingBottom8,
    },
    paddingBottom12: {
        ...BASE.paddingBottom12,
    },
    paddingBottom16: {
        ...BASE.paddingBottom16,
    },
    paddingBottom18: {
        ...BASE.paddingBottom18,
    },
    paddingBottom32: {
        ...BASE.paddingBottom32,
    },
    paddingBottom46: {
        ...BASE.paddingBottom46,
    },
    paddingBottom48: {
        ...BASE.paddingBottom48,
    },
    paddingBottom64: {
        ...BASE.paddingBottom64,
    },
    paddingBottom66: {
        ...BASE.paddingBottom66,
    },
    paddingBottom76: {
        ...BASE.paddingBottom76,
    },
    paddingBottom100: {
        ...BASE.paddingBottom100,
    },
    paddingBottom124: {
        ...BASE.paddingBottom124,
    },
    paddingBottom153: {
        ...BASE.paddingBottom153,
    },
    paddingBottom230: {
        ...BASE.paddingBottom230,
    },

    // padding top
    paddingTop2: {
        ...BASE.paddingTop2,
    },
    paddingTop4: {
        ...BASE.paddingTop4,
    },
    paddingTop10: {
        ...BASE.paddingTop10,
    },
    paddingTop12: {
        ...BASE.paddingTop12,
    },
    paddingTop14: {
        ...BASE.paddingTop14,
    },
    paddingTop16: {
        ...BASE.paddingTop16,
    },
    paddingTop17: {
        ...BASE.paddingTop17,
    },
    paddingTop18: {
        ...BASE.paddingTop18,
    },
    paddingTop20: {
        ...BASE.paddingTop20,
    },
    paddingTop24: {
        ...BASE.paddingTop24,
    },
    paddingTop31: {
        ...BASE.paddingTop31,
    },
    paddingTop32: {
        ...BASE.paddingTop32,
    },
    paddingTop36: {
        ...BASE.paddingTop36,
    },
    paddingTop46: {
        ...BASE.paddingTop46,
    },
    paddingTop50: {
        ...BASE.paddingTop50,
    },
    paddingTop56: {
        ...BASE.paddingTop56,
    },
    paddingTop64: {
        ...BASE.paddingTop64,
    },
    paddingTop76: {
        ...BASE.paddingTop76,
    },
    paddingTop100: {
        ...BASE.paddingTop100,
    },
    paddingTop132: {
        ...BASE.paddingTop132,
    },
    paddingTop138: {
        ...BASE.paddingTop138,
    },
    paddingTop140: {
        ...BASE.paddingTop140,
    },
    paddingTop156: {
        ...BASE.paddingTop156,
    },
    paddingTop182: {
        ...BASE.paddingTop182,
    },

    // padding left
    paddingLeft2: {
        ...BASE.paddingLeft2,
    },
    paddingLeft6: {
        ...BASE.paddingLeft6,
    },
    paddingLeft7: {
        ...BASE.paddingLeft7,
    },
    paddingLeft9: {
        ...BASE.paddingLeft9,
    },
    paddingLeft10: {
        ...BASE.paddingLeft10,
    },
    paddingLeft19: {
        ...BASE.paddingLeft19,
    },
    paddingLeft31: {
        ...BASE.paddingLeft31,
    },
    paddingLeft34: {
        ...BASE.paddingLeft34,
    },
    paddingLeft36: {
        ...BASE.paddingLeft36,
    },
    paddingLeft258: {
        ...BASE.paddingLeft258,
    },

    // height width
    heightWidth4: {
        ...BASE.heightWidth4,
    },
    heightWidth5: {
        ...BASE.heightWidth5,
    },
    heightWidth6: {
        ...BASE.heightWidth6,
    },
    heightWidth8: {
        ...BASE.heightWidth8,
    },
    heightWidth10: {
        ...BASE.heightWidth10,
    },
    heightWidth12: {
        ...BASE.heightWidth12,
    },
    heightWidth14: {
        ...BASE.heightWidth14,
    },
    heightWidth15: {
        ...BASE.heightWidth15,
    },
    heightWidth16: {
        ...BASE.heightWidth16,
    },
    heightWidth18: {
        ...BASE.heightWidth18,
    },
    heightWidth20: {
        ...BASE.heightWidth20,
    },
    heightWidth22: {
        ...BASE.heightWidth22,
    },
    heightWidth24: {
        ...BASE.heightWidth24,
    },
    heightWidth26: {
        ...BASE.heightWidth26,
    },
    heightWidth28: {
        ...BASE.heightWidth28,
    },
    heightWidth32: {
        ...BASE.heightWidth32,
    },
    heightWidth36: {
        ...BASE.heightWidth36,
    },
    heightWidth40: {
        ...BASE.heightWidth40,
    },
    heightWidth44: {
        ...BASE.heightWidth44,
    },
    heightWidth48: {
        ...BASE.heightWidth48,
    },
    height52Width48: {
        ...BASE.height52Width48,
    },
    heightWidth56: {
        ...BASE.heightWidth56,
    },
    heightWidth60: {
        ...BASE.heightWidth60,
    },
    heightWidth64: {
        ...BASE.heightWidth64,
    },
    heightWidth69: {
        ...BASE.heightWidth69,
    },
    heightWidth72: {
        ...BASE.heightWidth72,
    },
    heightWidth85: {
        ...BASE.heightWidth85,
    },
    heightWidth88: {
        ...BASE.heightWidth88,
    },
    heightWidth98: {
        ...BASE.heightWidth98,
    },
    heightWidth100: {
        ...BASE.heightWidth100,
    },
    heightWidth102: {
        ...BASE.heightWidth102,
    },
    heightWidth104: {
        ...BASE.heightWidth104,
    },
    heightWidth116: {
        ...BASE.heightWidth116,
    },
    heightWidth124: {
        ...BASE.heightWidth124,
    },
    heightWidth141: {
        ...BASE.heightWidth141,
    },
    heightWidth180: {
        ...BASE.heightWidth180,
    },
    heightWidth218: {
        ...BASE.heightWidth218,
    },
    heightWidth290: {
        ...BASE.heightWidth290,
    },

    // TouchableOpacity hitslops
    hitSlop5: {
        ...BASE.hitSlop5,
    },
    hitSlopVertical5: {
        ...BASE.hitSlopVertical5,
    },

    // width
    width0: {
        ...BASE.width0,
    },
    width2: {
        ...BASE.width2,
    },
    width6: {
        ...BASE.width6,
    },
    width8: {
        ...BASE.width8,
    },
    width10: {
        ...BASE.width10,
    },
    width12: {
        ...BASE.width12,
    },
    width16: {
        ...BASE.width16,
    },
    width18: {
        ...BASE.width18,
    },
    width20: {
        ...BASE.width20,
    },
    width24: {
        ...BASE.width24,
    },
    width70: {
        ...BASE.width70,
    },
    Width75: {
        ...BASE.Width75,
    },
    width93: {
        ...BASE.Width93,
    },
    Width113: {
        ...BASE.Width113,
    },
    width115: {
        ...BASE.width115,
    },
    width120: {
        ...BASE.width120,
    },
    Width152: {
        ...BASE.Width152,
    },
    Width153: {
        ...BASE.Width153,
    },
    width155: {
        ...BASE.Width155,
    },
    width160: {
        ...BASE.Width160,
    },
    width175: {
        ...BASE.Width175,
    },
    Width191: {
        ...BASE.Width191,
    },
    Width28: {
        ...BASE.Width28,
    },
    Width32: {
        ...BASE.Width32,
    },
    Width35: {
        ...BASE.Width35,
    },
    width37: {
        ...BASE.Width37,
    },
    Width40: {
        ...BASE.Width40,
    },
    Width44: {
        ...BASE.Width44,
    },
    Width48: {
        ...BASE.Width48,
    },
    Width52: {
        ...BASE.Width52,
    },
    Width54: {
        ...BASE.Width54,
    },
    Width56: {
        ...BASE.Width56,
    },
    Width59: {
        ...BASE.Width59,
    },
    Width60: {
        ...BASE.Width60,
    },
    Width62: {
        ...BASE.Width62,
    },
    Width65: {
        ...BASE.Width65,
    },
    Width68: {
        ...BASE.Width68,
    },
    Width72: {
        ...BASE.Width72,
    },
    Width78: {
        ...BASE.Width78,
    },
    Width80: {
        ...BASE.Width80,
    },
    Width84: {
        ...BASE.Width84,
    },
    Width89: {
        ...BASE.Width89,
    },
    Width90: {
        ...BASE.Width90,
    },
    Width93: {
        ...BASE.Width93,
    },
    width94: {
        ...BASE.width94,
    },
    width95: {
        ...BASE.width95
    },
    width98: {
        ...BASE.Width98,
    },
    width100: {
        ...BASE.Width100,
    },
    width102: {
        ...BASE.Width102,
    },
    width104: {
        ...BASE.Width104,
    },
    width110: {
        ...BASE.Width110,
    },
    width118: {
        ...BASE.Width118,
    },
    Width142: {
        ...BASE.Width142,
    },
    Width130: {
        ...BASE.Width130,
    },
    Width132: {
        ...BASE.Width132,
    },
    Width133: {
        ...BASE.Width133,
    },
    Width134: {
        ...BASE.Width134,
    },
    Width146: {
        ...BASE.Width146,
    },
    Width148: {
        ...BASE.Width148,
    },
    width156: {
        ...BASE.Width156,
    },
    Width162: {
        ...BASE.Width162,
    },
    width180: {
        ...BASE.width180,
    },
    width188: {
        ...BASE.width188,
    },
    Width194: {
        ...BASE.width194,
    },
    Width196: {
        ...BASE.width196,
    },
    width200: {
        ...BASE.width200,
    },
    width210: {
        ...BASE.width210,
    },
    width218: {
        ...BASE.width218,
    },
    width222: {
        ...BASE.width222,
    },
    width225: {
        ...BASE.width225,
    },
    Width230: {
        ...BASE.Width230,
    },
    Width238: {
        ...BASE.Width238,
    },
    Width240: {
        ...BASE.Width240,
    },
    Width245: {
        ...BASE.Width245,
    },
    width243: {
        ...BASE.Width243,
    },
    Width246: {
        ...BASE.Width246,
    },
    Width249: {
        ...BASE.Width249,
    },
    Width250: {
        ...BASE.width250,
    },
    width258: {
        ...BASE.width258,
    },
    width267: {
        ...BASE.width267,
    },
    width278: {
        ...BASE.width278
    },
    width290: {
        ...BASE.width290,
    },
    width280: {
        ...BASE.width280,
    },
    width296: {
        ...BASE.width296,
    },
    width306: {
        ...BASE.Width306,
    },
    width312: {
        ...BASE.Width312,
    },
    width316: {
        ...BASE.Width316,
    },
    width318: {
        ...BASE.Width318,
    },
    width326: {
        ...BASE.Width326,
    },
    width328: {
        ...BASE.Width328,
    },
    width336: {
        ...BASE.width336,
    },
    width340: {
        ...BASE.width340,
    },
    width342: {
        ...BASE.width342,
    },
    width348: {
        ...BASE.width348,
    },
    width358: {
        ...BASE.width358,
    },
    width370: {
        ...BASE.width370,
    },
    width374: {
        ...BASE.width374,
    },

    // height
    height0: {
        ...BASE.height0,
    },
    height1: {
        ...BASE.height1,
    },
    height2: {
        ...BASE.height2,
    },
    height4: {
        ...BASE.height4,
    },
    height8: {
        ...BASE.height8,
    },
    height10: {
        ...BASE.height10,
    },
    height11: {
        ...BASE.height11,
    },
    height12: {
        ...BASE.height12,
    },
    height13: {
        ...BASE.height13,
    },
    height14: {
        ...BASE.height14,
    },
    height15: {
        ...BASE.height15,
    },
    height17: {
        ...BASE.height17,
    },
    height20: {
        ...BASE.height20,
    },
    height22: {
        ...BASE.height22,
    },
    height24: {
        ...BASE.height24,
    },
    height25: {
        ...BASE.height25,
    },
    height28: {
        ...BASE.height28,
    },
    height30: {
        ...BASE.height30,
    },
    height32: {
        ...BASE.height32,
    },
    height34: {
        ...BASE.height34,
    },
    height36: {
        ...BASE.height36,
    },
    height37: {
        ...BASE.height37,
    },
    height38: {
        ...BASE.height38,
    },
    height40: {
        ...BASE.height40,
    },
    height43: {
        ...BASE.height43,
    },
    height44: {
        ...BASE.height44,
    },
    height48: {
        ...BASE.height48,
    },
    height49: {
        ...BASE.height49,
    },
    height50: {
        ...BASE.height50,
    },
    height52: {
        ...BASE.height52,
    },
    height56: {
        ...BASE.height56,
    },
    height60: {
        ...BASE.height60,
    },
    height62: {
        ...BASE.height62,
    },
    height64: {
        ...BASE.height64
    },
    height67: {
        ...BASE.height67
    },
    height70: {
        ...BASE.height70,
    },
    height72: {
        ...BASE.height72,
    },
    height76: {
        ...BASE.height76,
    },
    height82: {
        ...BASE.height82,
    },
    height80: {
        ...BASE.height80,
    },
    height82: {
        ...BASE.height82,
    },
    height84: {
        ...BASE.height84,
    },
    height95: {
        ...BASE.height95,
    },
    height98: {
        ...BASE.height98,
    },
    height100: {
        ...BASE.height100,
    },
    height104: {
        ...BASE.height104,
    },
    height105: {
        ...BASE.height105,
    },
    height117: {
        ...BASE.height117,
    },
    height120: {
        ...BASE.height120,
    },
    height124: {
        ...BASE.height124,
    },
    height126: {
        ...BASE.height126,
    },
    height128: {
        ...BASE.height128,
    },
    height130: {
        ...BASE.height130,
    },
    height140: {
        ...BASE.height140,
    },
    height144: {
        ...BASE.height144,
    },
    height164: {
        ...BASE.height164,
    },
    height169: {
        ...BASE.height169,
    },
    height141: {
        ...BASE.height141,
    },
    height146: {
        ...BASE.height146,
    },
    height148: {
        ...BASE.height148,
    },
    height153: {
        ...BASE.height153,
    },
    height172: {
        ...BASE.height172,
    },
    height173: {
        ...BASE.height173,
    },
    height178: {
        ...BASE.height178,
    },
    heigh180: {
        ...BASE.height180,
    },
    height186: {
        ...BASE.height186,
    },
    height194: {
        ...BASE.height194,
    },
    height200: {
        ...BASE.height200,
    },
    height208: {
        ...BASE.height208,
    },
    height219: {
        ...BASE.height219,
    },
    height226: {
        ...BASE.height226,
    },
    height231: {
        ...BASE.height231,
    },
    height238: {
        ...BASE.height238,
    },
    height240: {
        ...BASE.height240,
    },
    height245: {
        ...BASE.height245,
    },
    height260: {
        ...BASE.height260,
    },
    height278: {
        ...BASE.height278,
    },
    height290: {
        ...BASE.height290,
    },
    height282: {
        ...BASE.height282,
    },
    height288: {
        ...BASE.height288,
    },
    height322: {
        ...BASE.height322,
    },
    height336: {
        ...BASE.height336,
    },
    height346: {
        ...BASE.height346,
    },
    height360: {
        ...BASE.height360,
    },
    height370: {
        ...BASE.height370,
    },
    height428: {
        ...BASE.height428,
    },
    height445: {
        ...BASE.height445,
    },
    height465: {
        ...BASE.height465,
    },
    height488: {
        ...BASE.height488,
    },
    height495: {
        ...BASE.height495,
    },
    height512: {
        ...BASE.height512,
    },

    //vertical heights
    heightVertical250: {
        ...BASE.heightVertical250,
    },
    heightVertical280: {
        ...BASE.heightVertical280,
    },

    heightVertical290: {
        ...BASE.heightVertical290,
    },

    // opacity
    opacity0: {
        ...BASE.opacity0,
    },
    opacity12: {
        ...BASE.opacity12,
    },
    opacity24: {
        ...BASE.opacity24,
    },
    opacity48: {
        ...BASE.opacity48,
    },
    opacity50: {
        ...BASE.opacity50,
    },
    opacity60: {
        ...BASE.opacity60,
    },
    opacity64: {
        ...BASE.opacity64,
    },
    opacity75: {
        ...BASE.opacity75,
    },
    opacity80: {
        ...BASE.opacity80,
    },
    opacity85: {
        ...BASE.opacity85,
    },
    opacity90: {
        ...BASE.opacity90,
    },

    // padding horizontal
    paddingHorizontal4: {
        ...BASE.paddingHorizontal4,
    },
    paddingHorizontal6: {
        ...BASE.paddingHorizontal6,
    },
    paddingHorizontal7: {
        ...BASE.paddingHorizontal7,
    },
    paddingHorizontal8: {
        ...BASE.paddingHorizontal8,
    },
    paddingHorizontal9: {
        ...BASE.paddingHorizontal9,
    },
    paddingHorizontal10: {
        ...BASE.paddingHorizontal10,
    },
    paddingHorizontal12: {
        ...BASE.paddingHorizontal12,
    },
    paddingHorizontal16: {
        ...BASE.paddingHorizontal16,
    },
    paddingHorizontal18: {
        ...BASE.paddingHorizontal18,
    },
    paddingHorizontal20: {
        ...BASE.paddingHorizontal20,
    },
    paddingHorizontal24: {
        ...BASE.paddingHorizontal24,
    },
    paddingHorizontal26: {
        ...BASE.paddingHorizontal26,
    },
    paddingHorizontal28: {
        ...BASE.paddingHorizontal28,
    },
    paddingHorizontal30: {
        ...BASE.paddingHorizontal30,
    },
    paddingHorizontal32: {
        ...BASE.paddingHorizontal32,
    },
    paddingHorizontal38: {
        ...BASE.paddingHorizontal38,
    },
    paddingHorizontal45: {
        ...BASE.paddingHorizontal45,
    },
    paddingHorizontal48: {
        ...BASE.paddingHorizontal48,
    },
    paddingHorizontal56: {
        ...BASE.paddingHorizontal56,
    },
    paddingHorizontal58: {
        ...BASE.paddingHorizontal58,
    },
    paddingHorizontal64: {
        ...BASE.paddingHorizontal64,
    },
    paddingHorizontal68: {
        ...BASE.paddingHorizontal68,
    },
    paddingHorizontal85: {
        ...BASE.paddingHorizontal85,
    },
    paddingHorizontal92: {
        ...BASE.paddingHorizontal92,
    },
    paddingHorizontal96: {
        ...BASE.paddingHorizontal96,
    },
    paddingHorizontal106: {
        ...BASE.paddingHorizontal106,
    },
    paddingHorizontal118: {
        ...BASE.paddingHorizontal118,
    },

    // padding left
    paddingLeft4: {
        ...BASE.paddingLeft4,
    },
    paddingLeft8: {
        ...BASE.paddingLeft8,
    },
    paddingLeft12: {
        ...BASE.paddingLeft12,
    },
    paddingLeft13: {
        ...BASE.paddingLeft13,
    },
    paddingLeft16: {
        ...BASE.paddingLeft16,
    },
    paddingLeft18: {
        ...BASE.paddingLeft18,
    },
    paddingLeft22: {
        ...BASE.paddingLeft22,
    },
    paddingLeft24: {
        ...BASE.paddingLeft24,
    },
    paddingLeft48: {
        ...BASE.paddingLeft48,
    },
    paddingLeft49: {
        ...BASE.paddingLeft49,
    },
    paddingLeft78: {
        ...BASE.paddingLeft78,
    },
    paddingLeft100: {
        ...BASE.paddingLeft100,
    },
    paddingLeft242: {
        ...BASE.paddingLeft242,
    },

    // padding right
    paddingRight2: {
        ...BASE.paddingRight2,
    },
    paddingRight4: {
        ...BASE.paddingRight4,
    },
    paddingRight6: {
        ...BASE.paddingRight6,
    },
    paddingRight8: {
        ...BASE.paddingRight8,
    },
    paddingRight10: {
        ...BASE.paddingRight10,
    },
    paddingRight16: {
        ...BASE.paddingRight16,
    },
    paddingRight24: {
        ...BASE.paddingRight24,
    },
    paddingRight28: {
        ...BASE.paddingRight28,
    },
    paddingRight30: {
        ...BASE.paddingRight30,
    },

    // padding vertical
    paddingVertical2: {
        ...BASE.paddingVertical2,
    },
    paddingVertical4: {
        ...BASE.paddingVertical4,
    },
    paddingVertical5: {
        ...BASE.paddingVertical5,
    },
    paddingVertical6: {
        ...BASE.paddingVertical6,
    },
    paddingVertical7: {
        ...BASE.paddingVertical7,
    },
    paddingVertical8: {
        ...BASE.paddingVertical8,
    },
    paddingVertical10: {
        ...BASE.paddingVertical10,
    },
    paddingVertical12: {
        ...BASE.paddingVertical12,
    },
    paddingVertical14: {
        ...BASE.paddingVertical14,
    },
    paddingVertical16: {
        ...BASE.paddingVertical16,
    },
    paddingVertical18: {
        ...BASE.paddingVertical18,
    },
    paddingVertical19: {
        ...BASE.paddingVertical19,
    },
    paddingVertical20: {
        ...BASE.paddingVertical20,
    },
    paddingVertical22: {
        ...BASE.paddingVertical22,
    },
    paddingVertical24: {
        ...BASE.paddingVertical24,
    },
    paddingVertical70: {
        ...BASE.paddingVertical70,
    },

    // padding
    padding0: {
        ...BASE.padding0,
    },
    padding1: {
        ...BASE.padding1,
    },
    padding2: {
        ...BASE.padding2,
    },
    padding4: {
        ...BASE.padding4,
    },
    padding7: {
        ...BASE.padding7,
    },
    padding8: {
        ...BASE.padding8,
    },
    padding9: {
        ...BASE.padding9,
    },
    padding10: {
        ...BASE.padding10,
    },
    padding12: {
        ...BASE.padding12,
    },
    padding14: {
        ...BASE.padding14,
    },
    padding16: {
        ...BASE.padding16,
    },
    padding20: {
        ...BASE.padding20,
    },
    padding24: {
        ...BASE.padding24,
    },

    // paddingBottom
    paddingBottom2: {
        ...BASE.paddingBottom2,
    },

    // border radius
    borderRadius2: {
        // ...BASE.borderRadius2,
        borderRadius: 2,
    },
    borderRadius4: {
        // ...BASE.borderRadius4,
        borderRadius: 4,
    },
    borderRadius5: {
        // ...BASE.borderRadius5,
        borderRadius: 5,
    },
    borderRadius6: {
        // ...BASE.borderRadius6,
        borderRadius: 6,
    },
    borderRadius8: {
        // ...BASE.borderRadius8,
        borderRadius: 8,
    },
    borderRadius10: {
        // ...BASE.borderRadius10,
        borderRadius: 10,
    },
    borderRadius12: {
        // ...BASE.borderRadius12,
        borderRadius: 12,
    },
    borderRadius13: {
        // ...BASE.borderRadius13,
        borderRadius: 13,
    },
    borderRadius15: {
        // ...BASE.borderRadius15,
        borderRadius: 15,
    },
    borderRadius16: {
        // ...BASE.borderRadius16,
        borderRadius: 16,
    },
    borderRadius18: {
        // ...BASE.borderRadius18,
        borderRadius: 18,
    },
    borderRadius20: {
        borderRadius: 20,
    },
    borderRadius25: {
        borderRadius: 25,
    },
    borderRadius30: {
        // ...BASE.borderRadius30,
        borderRadius: 30,
    },
    borderRadius32: {
        // ...BASE.borderRadius32,
        borderRadius: 32,
    },
    borderRadius100: {
        // ...BASE.borderRadius100,
        borderRadius: 100,
    },
    borderTopLeftRadius16: {
        // ...BASE.borderTopLeftRadius16,
        borderTopLeftRadius: 16,
    },
    borderTopRightRadius16: {
        // ...BASE.borderTopRightRadius16,
        borderTopRightRadius: 16,
    },
    borderBottomRightRadius16: {
        // ...BASE.borderBottomRightRadius16,
        borderBottomRightRadius: 16,
    },
    borderBottomLeftRadius16: {
        // ...BASE.borderBottomLeftRadius16,
        borderBottomLeftRadius: 16,
    },
    borderTopRightRadius8: {
        // ...BASE.borderTopRightRadius8,
        borderTopRightRadius: 8,
    },
    borderTopLeftRadius8: {
        // ...BASE.borderTopLeftRadius8,
        borderTopLeftRadius: 8,
    },
    borderBottomLeftRadius8: {
        // ...BASE.borderBottomLeftRadius8,
        borderBottomLeftRadius: 8,
    },
    borderBottomRightRadius8: {
        // ...BASE.borderBottomRightRadius8,
        borderBottomRightRadius: 8,
    },

    // maxWidth
    maxWidth65: {
        ...BASE.maxWidth65,
    },
    maxWidth114: {
        ...BASE.maxWidth114,
    },
    width270: {
        ...BASE.width270,
    },
    width268: {
        ...BASE.width268,
    },

    // max height
    maxHeightFull95: {
        ...BASE.maxHeightFull95,
    },
    maxHeightFull70: {
        ...BASE.maxHeightFull70,
    },
    maxHeightFull75: {
        ...BASE.maxHeightFull75,
    },


    // right
    right16: {
        ...BASE.right16,
    },
    // right16: {
    //   ...BASE.right16,
    // },

    // bottom
    bottom5: {
        ...BASE.bottom5,
    },
    bottom7: {
        ...BASE.bottom7,
    },
    bottom8: {
        ...BASE.bottom8,
    },
    bottom15: {
        ...BASE.bottom15,
    },
    bottom16: {
        ...BASE.bottom16,
    },
    bottom30: {
        ...BASE.bottom30,
    },
    bottom75: {
        ...BASE.bottom75,
    },

    // border color
    borderColorTopaz: {
        ...BASE.borderColorTopaz,
    },
    borderColorTransparent: {
        ...BASE.borderColorTransparent,
    },

    // height dimension styles
    heightOnDeviceHeight256: {
        ...BASE.heightOnDeviceHeight256,
    },
    marginTopOnHeight110: {
        ...BASE.marginTopOnHeight110,
    },
    top14: {
        ...BASE.top14,
    },
    top16: {
        ...BASE.top16,
    },
    customModal: {
        height: CONSTANTS.Height,
        width: CONSTANTS.Width,
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    topMinus4: {
        ...BASE.topMinus4,
    },
    top8: {
        ...BASE.top8,
    },
    top16: {
        top: CONSTANTS.Width16,
    },
    top43: {
        top: CONSTANTS.Width43,
    },
    top36: {
        top: CONSTANTS.Width36,
    },
    topMinus24: {
        ...BASE.topMinus24
    },
    topMinus14: {
        ...BASE.topMinus14
    },
    bottom0: {
        bottom: 0,
    },
    right0: {
        right: 0,
    },
    left0: {
        left: 0,
  },
    right8: {
        ...BASE.right8,
    },
    right_10: {
        ...BASE.right_10,
    },
    minWidth20: {
        ...BASE.minWidth20,
    },
    minWidth104: {
        ...BASE.minWidth104,
    },
    minWidthFull33: {
        ...BASE.minWidthFull33,
    },
    minWidthFull70: {
        ...BASE.minWidthFull70,
    },
    minWidth110: {
        ...BASE.minWidth110,
    },
    right24: {
        ...BASE.right24
    },
    top10: {
        ...BASE.top10
    },
    top20: {
        ...BASE.top20
    },
    top24: {
        ...BASE.top24
    },
    left12: {
        ...BASE.left12
    },
    left16: {
        ...BASE.left16
    },
    bottom12: {
        ...BASE.bottom12
    },
    bottom24: {
        ...BASE.bottom24
    },

    leftRight0: {
        ...BASE.left0,
        ...BASE.right0
    },

    cardShadow: {
        shadowColor: '#000',
        shadowOffset: {
            width: 1,
            height: 1,
        },
        shadowOpacity: 0.16,
        shadowRadius: 4,
        elevation: 1,
    },
    cardShadowLite: {
        elevation: 1,
    },
    boxShadow: {
        shadowColor: "rgba(203, 203, 203, 0.25)",
        shadowOffset: {
            boxShadow: "0px 4px 13.7px 0px ",
        },
        shadowOpacity: 0.40,
        shadowRadius: 7,
        elevation: 1,
    },
});
