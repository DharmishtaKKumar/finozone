/*
 *   File : fund-detail.js
 *   Author URI : https://evoqins.com
 *   Description : fund details screen
 *   Integrations : react-native-collapsible/Accordion, react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState, useRef, Fragment } from "react";
import { View, Text, ScrollView, StatusBar, FlatList, Image, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import Accordion from 'react-native-collapsible/Accordion';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { AreaChart } from "../../Components/Charts";
import { Slider } from '../../Components/FormElement';
import { LineButton, PrimaryButton } from "../../Components/Button";
import { CustomNavBar } from "../../Components/Header";
import { Chip } from "../../Components/Chip";
import { _amountInWords, _formatToRupees } from "../../../Helper/converter";
import { Service } from "../../../Service";
import { _checkKycStatus, _getProfile } from "../../../Helper";
import { Store } from "../../../Store";

const COMPARISON_DATA = [
    {
        name: 'Savings a/c',
    },
    {
        name: 'Fixed deposit',
    },
    {
        name: 'This fund',
    },
];

export default function FundDetail(props) {

    // reference variables
    const scrollRef = useRef();
    const yPosition = useRef(0);
    const initialRender = useRef(true);

    // navigation declaration
    const navigation = useNavigation();
    let SIGNUP_PROGRESS_DATA = Store.getState().Reducer.SIGNUP_PROGRESS;

    // useStates declaration
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoader, setApiLoader] = useState(false);
    const [sipLoader, setSipLoader] = useState(false);
    const [chartLoading, setChartLoading] = useState(true);
    const [mfId, setMfId] = useState(props.route.params.mf_id);
    const [canInvest, setCanInvest] = useState(props.route.params.can_invest);
    const [scrollEnabled, setScrollEnabled] = useState(true);
    const [fundData, setFundData] = useState({});
    const [selectedPortfolio, setSelectedPortfolio] = useState(1);
    const [portfolioData, setPortfolioData] = useState({});
    const [holdingsData, setHoldingsData] = useState([]);
    const [sectorData, setSectorData] = useState([]);
    const [showMore, setShowMore] = useState(false);
    const [fundManagersList, setFundManagersList] = useState([]);
    const [activeSection, setActiveSection] = useState([]);
    const [detailsData, setDetailsData] = useState([1]);
    const [sip, setSip] = useState(0);
    const [sipSlider, setSipSlider] = useState({
        min: 0,
        max: 100000
    });
    const [lumpsum, setLumpsum] = useState(0);
    const [lumpsumSlider, setLumpsumSlider] = useState({
        min: 0,
        max: 100000
    });
    const [finalCorpus, setFinalCorpus] = useState('');
    const [finalReturns, setFinalReturns] = useState('');
    const [returnsPercentage, setReturnsPercentage] = useState('');
    const [comparisonData, setComparisonData] = useState([]);
    const [returnsData, setReturnsData] = useState([]);
    const [chartFilterData, setChartFilterData] = useState([]);
    const [chartFilterId, setChartFilterId] = useState(null);
    const [chartData, setChartData] = useState([]);
    const [comparisonFilterId, setComparisonFilterId] = useState(null);
    const [investDisabled, setInvestDisabled] = useState(false);
    const [sipDisable, setSipDisable] = useState(false);

    useEffect(() => {
        _getFundDetails();
    }, []);

    useEffect(() => {
        if (initialRender.current == true) {
            return;
        }

        if (selectedPortfolio == 1) {
            let data = portfolioData?.holdings || [];
            showMore == true ? setHoldingsData(data) : setHoldingsData(data.slice(0, 5));
        } else {
            let data = portfolioData?.sector || [];
            showMore == true ? setSectorData(data) : setSectorData(data.slice(0, 5));
        }
    }, [showMore, selectedPortfolio]);

    useEffect(() => {
        // if (initialRender.current == false) {
        setChartLoading(true);
        _getFundPerformance();
        // }
    }, [chartFilterId]);

    useEffect(() => {
        if (returnsData.length > 0 && initialRender.current == false) {
            _calculateCorpusReturnsComparisons();
        }
    }, [sip, comparisonFilterId, returnsData, lumpsum, screenLoading]);

    // calculating corpus and returns and comparison data
    const _calculateCorpusReturnsComparisons = () => {
        let tenure_index = returnsData.findIndex((item) => item.filter_type == comparisonFilterId);
        let months = Number(returnsData[tenure_index].period_number);
        let amount_invested = (sip * months) + lumpsum;
        setFinalCorpus(amount_invested);

        let yearly_rate = returnsData[tenure_index].fund;
        // let yearly_rate = returnsData[tenure_index].fund.toFixed(2);

        let total_returns = _getTotalReturns(sip, lumpsum, months, yearly_rate);

        setFinalReturns(total_returns);
        setReturnsPercentage(yearly_rate);

        let max_returns_percentage = 0;
        let fill_data = COMPARISON_DATA.map((item) => {
            returns_percentage = _returnPercentage(item.name, tenure_index);

            let item_amount = _getTotalReturns(sip, lumpsum, months, returns_percentage);

            max_returns_percentage = Math.max(returns_percentage, max_returns_percentage);

            return {
                ...item,
                returns_percentage: returns_percentage,
                investment_amount: item_amount,
            }
        });

        let final_fill_data = fill_data.map((item) => {
            return {
                ...item,
                fill_percentage: (item.returns_percentage / max_returns_percentage) * 100,
                compare: max_returns_percentage == item.returns_percentage ? true : false
            }
        });
        setComparisonData(final_fill_data);
    }

    const _returnPercentage = (type, tenure_index) => {
        let percentage;
        if (type == 'Savings a/c') {
            percentage = returnsData[tenure_index].savings;
        }
        if (type == 'Fixed deposit') {
            percentage = returnsData[tenure_index].fd;
        }
        if (type == 'This fund') {
            percentage = returnsData[tenure_index].fund;
        }
        return percentage;
        // return percentage.toFixed(2);
    }

    // total returns calculation
    const _getTotalReturns = (sip, lumpsum, months, returns_percentage) => {
        // let monthly_rate = returns_percentage / 100 / 12;
        let monthly_rate = returns_percentage / 12 / 100;
        let yearly_rate = returns_percentage / 100;

        // sip returns formula
        let sip_returns = 0;
        if (returns_percentage != 0) {
            // sip_returns = sip * (Math.pow(1 + monthly_rate, months) - 1) * (1 + monthly_rate) / monthly_rate;

            // formula
            //future value =  P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
            sip_returns = sip * ((Math.pow(1 + monthly_rate, months) - 1) / monthly_rate) * (1 + monthly_rate);
        } else {
            sip_returns = sip * months;
        }

        let lumpsum_returns = 0;
        let years = months / 12;

        // lumpsum returns formula
        lumpsum_returns = Math.round(lumpsum * Math.pow(1 + yearly_rate, years));

        return sip_returns + lumpsum_returns;
    }

    // handling portfolio tabs
    const _handlePortfolio = (type) => {
        setSelectedPortfolio(type);
    }

    // handling accordian
    const _updateAccordian = (section) => {
        setActiveSection(section);
    }

    const _handleScroll = (event) => {
        let { y } = event.nativeEvent.contentOffset;
        yPosition.current = y;
    }

    const _handleAccordianHeader = (section, is_active) => {
        if (is_active == true) {
            setActiveSection([]);
        } else {
            setActiveSection([section - 1]);
            let height = Dimensions.get('window').height;
            let scroll_height = height * 0.65;           // programmatically scrolling the scrollview to avoid flickering
            scrollRef.current.scrollTo({ y: yPosition.current + scroll_height, animated: true });
        }
    }

    // handling sip slider
    const _handleSipSlider = (value) => {
        setSip(value);
    }

    // handling lumpsum slider
    const _handleLumpsumSlider = (value) => {
        setLumpsum(value);
    }

    //handle sip button 
    const _handleSipInvest = async () => {
        setSipLoader(true);
        let user_status = await _getProfile();

        if (user_status.status == false) {
            setSipLoader(false);
            navigation.navigate('signIn');
            return;
        }

        let kyc_status = await _checkKycStatus();
        // if (kyc_status == 1) {
        if (kyc_status == 3) {  // for just testing investment 
            let data = {
                id: mfId,
                flow: 'FUND',
                type: null,
                available_investments: {
                    sip_invest: fundData.sip_available,
                    lumpsum_invest: fundData.lumpsum_available,
                }
            }
            navigation.navigate('direct-investment', {
                data: data,
                activeTab: 1
            });
        } else if (kyc_status == 2) {
            Toast.show({ type: 'success', text1: 'Your KYC is under verification. We will update you on the status soon.' });
        } else if (kyc_status == 1) {
            // if (SIGNUP_PROGRESS_DATA.status == 'NOMINEE_ADDED') {
            //     navigation.navigate('documents');
            // } else {
                navigation.navigate('personalDetail');
            // }
        }
        setSipLoader(false);

    }
    //  handling primary button
    const _handleLumpsumInvest = async () => {
        setApiLoader(true);
        let user_status = await _getProfile();

        if (user_status.status == false) {
            setApiLoader(false);
            navigation.navigate('signIn');
            return;
        }

        let kyc_status = await _checkKycStatus();
        // if (kyc_status == 1) {
        if (kyc_status == 3) {  // for investment purpose 
            let data = {
                id: mfId,
                flow: 'FUND',
                type: null,
                available_investments: {
                    sip_invest: fundData.sip_available,
                    lumpsum_invest: fundData.lumpsum_available,
                }
            }
            navigation.navigate('direct-investment', {
                data: data,
                activeTab: 2
            });
        } else if (kyc_status == 2) {
            Toast.show({ type: 'success', text1: 'Your KYC is under verification. We will update you on the status soon.' });
        } else if (kyc_status == 1) {
            // if (SIGNUP_PROGRESS_DATA.status == 'NOMINEE_ADDED') {
            //     navigation.navigate('documents');
            // } else {
                navigation.navigate('personalDetail');
            // }
        }
        setApiLoader(false);
    }

    const _handleChartFilter = (id) => {
        setChartFilterId(id);
    }

    const _handleInvestedFilter = (id) => {
        setComparisonFilterId(id);
    }

    // API - api to get the fund details
    const _getFundDetails = async () => {
        let is_get = false;
        let api = 'scheme/detail';
        let params = {
            mf_id: mfId,
            // mf_id: 1118,
            is_in: null
        };

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api + ' response |', JSON.stringify(response), params);
            if (response.status_code == 200) {
                let data = response.data;
                setFundData(data);
                // Bulk-catalog funds (ingested) can come back without returns/manager/portfolio
                // meta. Guard every array/index access so a sparse fund renders instead of crashing.
                setSip(data.min_investment?.min_invest_sip);
                setLumpsum(data.min_investment?.min_invest);
                setPortfolioData(data.portfolio);
                setHoldingsData(data.portfolio?.holdings?.slice(0, 5));      // not showing more than 5 values initially
                setSectorData(data.portfolio?.sector?.slice(0, 5));          // for both holdings and sector
                setFundManagersList(data.fund_manager || []);

                let trailing_returns = data.trailing_returns || [];
                let perf_filters_src = data.fund_perf_filters || [];

                // for returns data
                let returns_data = trailing_returns.map((item, index) => {
                    return {
                        ...item,
                        filter_type: perf_filters_src[index]?.filter_type
                    }
                });
                if (returns_data.length > 0) {
                    setComparisonFilterId(returns_data[0].filter_type);
                }
                setReturnsData(returns_data);

                // for chart filter data
                let fund_perf_filters = perf_filters_src.map((item, index) => {
                    return {
                        ...item,
                        returns_percentage: trailing_returns[index]?.fund
                    }
                });
                setChartFilterData(fund_perf_filters);
                if (fund_perf_filters.length > 0) {
                    setChartFilterId(fund_perf_filters[fund_perf_filters.length - 1].filter_type);
                }

                // if both sip and lumpsum investments are false then disabling the invest button
                if (data.lumpsum_available == false) {
                    setInvestDisabled(true);
                }
                if (data.sip_available == false) {
                    setSipDisable(true);
                }
            }
            initialRender.current = false;
            setScreenLoading(false);
        } catch (error) {
            setScreenLoading(false);
            console.log(api + ' error |', error);
        }
    }

    // API - api to get the fund performance to show the chart
    const _getFundPerformance = async () => {
        let is_get = false;
        let api = 'fund/performance';
        let params = {
            mf_id: mfId,
            filter_type: chartFilterId
        };

        try {
            setChartLoading(true);
            let response = await Service(is_get, api, params);
            // console.log(api + ' response |', JSON.stringify(response), params);
            if (response.status_code == 200) {
                let x_axis_data = response.data.labels;
                let y_axis_data = response.data.datasets;

                let temp_entry = {};
                let temp_data = [];
                for (let index = 0; index < y_axis_data.length; index++) {
                    temp_entry = {
                        x: index,
                        y: y_axis_data[index],
                        price: y_axis_data[index],
                        date: x_axis_data[index],
                        nav: y_axis_data[index]
                    };
                    temp_data.push(temp_entry);
                }
                setChartData([...temp_data]);
            }
            setChartLoading(false);
        } catch (error) {
            setChartLoading(false);
            console.log(api + ' error |', error);
        }
    }

    // INLINE COMPONENT - fund detail item
    const FundDetailItem = (props) => {
        return (
            <View>
                {/* label */}
                <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight22]}>
                    {props.label}:
                </Text>

                {/* value */}
                <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight22]}>
                    {props.data}
                </Text>
            </View>
        )
    }

    const FundPortfolio = ({ data }) => {
        return (
            <View>
                <View style={[Styles.row]}>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.marginRight16, selectedPortfolio == 1 && Styles.borderBottomWidth2, Styles.borderBottomColorPrimary]}
                        onPress={() => _handlePortfolio(1)}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, selectedPortfolio == 1 ? [Styles.manropeSemiBold, Styles.colorBlackTheme] : [Styles.manropeRegular, Styles.colorSecondaryGrey]]}>
                            Holdings
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[selectedPortfolio == 2 && Styles.borderBottomWidth2, Styles.borderBottomColorPrimary]}
                        onPress={() => _handlePortfolio(2)}>
                        <Text style={[Styles.fontSize14, Styles.lineHeight24, selectedPortfolio == 2 ? [Styles.manropeSemiBold, Styles.colorBlackTheme] : [Styles.manropeRegular, Styles.colorSecondaryGrey]]}>
                            Sector
                        </Text>
                    </TouchableOpacity>
                </View>

                {
                    data?.length > 0 &&
                    <View style={[Styles.marginTop16, Styles.rowSpaceCenter]}>
                        <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                            Name
                        </Text>

                        <View style={[, Styles.paddingRight16]}>
                            <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                % Assets
                            </Text>
                        </View>
                    </View>
                }
            </View>
        )

    }

    // INLINE COMPONENT - portfolio component
    const PortFolioItem = (portfolioProps) => {
        return (
            <View style={[Styles.paddingVertical8, Styles.rowSpaceCenter]}>

                {/* name */}
                <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight24, Styles.fullWidth70]}>
                    {portfolioProps.data.name}
                </Text>

                {/* percentage */}
                <View style={[Styles.paddingRight28]}>
                    <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight24]}>
                        {portfolioProps.data.allocation}
                    </Text>
                </View>
            </View>

        )
    }

    // INLINE COMPONENT - accordian header
    const _renderHeader = (section, _, is_active) => {
        return (
            <TouchableOpacity style={[Styles.rowSpaceCenter, Styles.backgroundColorWhite, Styles.marginRight2, Styles.paddingHorizontal16, Styles.paddingBottom16]}
                activeOpacity={CONSTANTS.activeOpacity}
                onPress={() => _handleAccordianHeader(section, is_active)}>
                <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight26]}>
                    Other details
                </Text>

                <Icon name='down'
                    size={CONSTANTS.Width19}
                    style={is_active ? Styles.transForm180 : null}
                    color={COLORS.THEME_BLACK} />
            </TouchableOpacity>
        )
    }


    // INLINE COMPONENT - accordian content
    const _renderContent = () => {
        return (
            <View style={[Styles.backgroundColorWhite, Styles.padding16, canInvest == true && Styles.paddingBottom48]}>
                <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight26]}>
                    Returns Calculator
                </Text>

                {/* sip slider */}
                <View style={[Styles.marginTop16]}>
                    <Text style={[Styles.manropeRegular, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                        Select your Monthly SIP <Text style={[Styles.colorBlackTheme, Styles.manropeSemiBold]}>₹{_formatToRupees(sip)}</Text>
                    </Text>
                </View>

                <Slider min={sipSlider['min']}
                    max={sipSlider['max']}
                    values={[sip]}
                    step={100}
                    type={1}
                    sliderLength={CONSTANTS.Width328}
                    onValuesChange={(value) => _handleSipSlider(value)} />

                {/* lumpsum slider */}
                <View style={[Styles.marginTop16]}>
                    <Text style={[Styles.manropeMedium, Styles.colorSecondary, Styles.fontSize14, Styles.lineHeight20]}>
                        Select Lumpsum <Text style={[Styles.colorBlackTheme, Styles.manropeSemiBold]}>₹{_formatToRupees(lumpsum)}</Text>
                    </Text>
                </View>
                <Slider min={lumpsumSlider['min']}
                    max={lumpsumSlider['max']}
                    values={[lumpsum]}
                    step={500}
                    type={1}
                    sliderLength={CONSTANTS.Width328}
                    onValuesChange={(value) => _handleLumpsumSlider(value)} />

                {/* tenure plan */}
                <View style={[Styles.rowCenter]}>
                    <View style={[Styles.marginRight16]}>
                        <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize14, Styles.lineHeight20]}>
                            Invested for
                        </Text>
                    </View>

                    <ScrollView horizontal={true}
                        showsHorizontalScrollIndicator={true}
                        bounces={false}
                        overScrollMode={'never'}>
                        {
                            returnsData.map((item, index) => {
                                return (
                                    <TouchableOpacity key={index}
                                        activeOpacity={CONSTANTS.activeOpacity}
                                        style={[Styles.paddingHorizontal12, Styles.paddingVertical8, Styles.marginRight10, Styles.borderRadius8, comparisonFilterId == item.filter_type ? [Styles.backgroundColorGreen] : [Styles.borderColorSoftPeachGrey, Styles.borderWidth1]]}
                                        hitSlop={Styles.hitSlop5}
                                        onPress={() => _handleInvestedFilter(item.filter_type)}>
                                        <Text style={[Styles.fontSize12, Styles.lineHeight17, comparisonFilterId == item.filter_type ? [Styles.colorWhite, Styles.manropeBold] : [Styles.colorBlackTheme, Styles.manropeRegular]]}>
                                            {item.period}
                                        </Text>
                                    </TouchableOpacity>
                                )
                            })
                        }
                    </ScrollView>
                </View>

                {/* final corpus */}
                <View style={[Styles.marginTop32]}>
                    <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight20]}>
                        Final corpus:{' '}<Text style={[Styles.manropeSemiBold, Styles.fontSize18]}>₹{_formatToRupees(finalCorpus)}</Text>
                    </Text>
                </View>

                {/* return percentage */}
                <View style={[Styles.marginTop16]}>
                    <Text style={[Styles.manropeRegular, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight20]}>
                        Total returns:{' '}
                        <Text style={[Styles.manropeSemiBold, Styles.fontSize18]}>₹{_formatToRupees(finalReturns - finalCorpus)}{' '}</Text>
                        <Text style={[Styles.manropeRegular, returnsPercentage >= 0 ? Styles.colorSuccessGreen : Styles.colorRed]}>({returnsPercentage}%)</Text>
                    </Text>
                </View>

                <View style={[Styles.marginTop24]}>
                    <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight18]}
                        numberOfLines={2}>
                        *Note: The corpus and return calculation is based on fund actual returns for the selected years.
                    </Text>
                </View>

                <View style={[Styles.marginTop16, Styles.marginBottom8]}>
                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight20]}
                        numberOfLines={2}>
                        Investment Comparison
                    </Text>
                </View>

                {/* Comparision box */}
                <View style={[Styles.backgroundColorGreyWhite, Styles.paddingVertical16, Styles.paddingHorizontal28, Styles.borderRadius16, Styles.rowSpaceCenter]}>
                    {
                        comparisonData.map((item, index) => {
                            return (
                                <View style={[Styles.justifyCenter, Styles.alignContentCenter]}
                                    key={index}>
                                    <View style={[Styles.backgroundColorWhite, Styles.borderRadius2, Styles.padding4, Styles.cardShadow]}>
                                        <Text style={[Styles.manropeBold, Styles.colorBlackTheme, Styles.fontSize10, Styles.lineHeight15, Styles.textAlignCenter]}>
                                            ₹{_formatToRupees(item.investment_amount)}
                                        </Text>
                                        <Text style={[Styles.manropeMedium, Styles.fontSize10, Styles.lineHeight15, Styles.textAlignCenter, item.returns_percentage >= 0 ? Styles.colorSuccessGreen : Styles.colorRed]}>
                                            ({item.returns_percentage}%)
                                        </Text>
                                    </View>

                                    <View style={[Styles.Width32, Styles.borderRadius4, Styles.backgroundColorSoftPeachGrey, Styles.marginTop6, Styles.alignSelfCenter, Styles.columnReverse, { height: CONSTANTS.Width104 }]}>
                                        <View style={[Styles.borderRadius4, item.compare == true ? Styles.backgroundColorGreen : Styles.backgroundColorDarkishGrey, { height: CONSTANTS.Width104 * item.fill_percentage / 100 }]} />
                                    </View>

                                    <View style={[Styles.marginTop8]}>
                                        <Text style={[Styles.manropeBold, Styles.fontSize12, Styles.lineHeight17, Styles.textAlignCenter, item.compare == true ? Styles.colorBlackTheme : Styles.colorGunSmokeGrey]}
                                            numberOfLines={2}>
                                            {item.name}
                                        </Text>
                                    </View>
                                </View>
                            )
                        })
                    }
                </View>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorWhite]}
            edges= {CONSTANTS.edges}>

            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

            {
                screenLoading == true ? (
                    <View style={[Styles.flexOne, Styles.center]}>
                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                    </View>
                ) : (
                    <View style={[Styles.flexOne]}>
                        <ScrollView style={[Styles.flexOne]}
                            showsVerticalScrollIndicator={false}
                            scrollEnabled={scrollEnabled}
                            bounces={false}
                            ref={scrollRef}
                            scrollToOverflowEnabled={true}
                            onScroll={_handleScroll}
                            contentContainerStyle={[activeSection.length == 0 && canInvest == true && Styles.paddingBlottom80]}
                            overScrollMode={'never'}>


                            <View style={[Styles.paddingHorizontal16, Styles.backgroundColorWhite]}>

                                {/* navigation bar */}
                                <CustomNavBar navigationEnabled={true}
                                    title={null}
                                    rightIcon={null} />

                                {/* fund name section */}
                                <View style={[Styles.row, Styles.marginBottom20, Styles.borderWidth1, Styles.borderColorBrightGrey, Styles.borderRadius16, Styles.paddingVertical12]}>
                                    <View style={[Styles.backgroundColorWhite, Styles.Width56, Styles.height56, Styles.center, Styles.borderRadius8, Styles.paddingVertical10, Styles.paddingHorizontal8]}>
                                        <Image source={{ uri: fundData.image }}
                                            style={[Styles.heightWidth36]}
                                            resizeMode='contain' />
                                    </View>
                                    <View style={[Styles.marginLeft8]}>
                                        <View style={[Styles.row]}>
                                            <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize16, Styles.lineHeight20, Styles.fullWidth90, Styles.flexWrap]}>
                                                {fundData.scheme_name}
                                            </Text>
                                        </View>

                                        {/* fund types */}
                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4, Styles.flexWrap]}>
                                            {
                                                (fundData.asset_category != null) &&
                                                <View style={[Styles.marginRight8]}>
                                                    <Chip name={fundData.asset_category}
                                                        type={2}
                                                        disabled={true} />
                                                </View>
                                            }
                                            {
                                                (fundData.option_name != null) &&
                                                <Chip name={fundData.option_name}
                                                    type={2}
                                                    disabled={true} />
                                            }

                                        </View>
                                    </View>
                                </View>

                                {/* area chart */}
                                {
                                    chartFilterData != undefined &&
                                    <AreaChart filterId={chartFilterId}
                                        filterData={chartFilterData}
                                        loading={chartLoading || screenLoading}
                                        data={chartData}
                                        handleFilter={_handleChartFilter} />
                                }


                                {/* fund detail section */}
                                <View style={[Styles.marginTop24]}>
                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom16]}>
                                        <View style={[Styles.flexTwo]}>
                                            <FundDetailItem label={fundData.nav_date ? `NAV (${fundData.nav_date})` : 'NAV'}
                                                data={fundData.nav != null ? `₹${fundData.nav}` : '—'} />
                                        </View>
                                        <View style={[Styles.flexTwo]}>
                                            <FundDetailItem label='Fund Size'
                                                data={fundData.fund_size != null ? `₹${fundData.fund_size} Cr` : '—'} />
                                        </View>
                                    </View>

                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom16]}>
                                        <View style={[Styles.flexTwo]}>
                                            <FundDetailItem label='Min. SIP Invest'
                                                data={fundData.min_investment?.min_invest_sip != null ? `₹${_formatToRupees(fundData.min_investment.min_invest_sip)}` : '—'} />
                                        </View>
                                        <View style={[Styles.flexTwo]}>
                                            <FundDetailItem label='Min. lumpsum Invest'
                                                data={fundData.min_investment?.min_invest != null ? `₹${_formatToRupees(fundData.min_investment.min_invest)}` : '—'} />
                                        </View>
                                    </View>

                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom16]}>
                                        <View style={[Styles.flexTwo]}>
                                            <FundDetailItem label='Risk'
                                                data={fundData.risk_profile || '—'} />
                                        </View>
                                        <View style={[Styles.flexTwo]}>
                                            <FundDetailItem label='Expense ratio'
                                                data={fundData.regular_expense != null ? `${fundData.regular_expense}%` : '—'} />
                                        </View>
                                    </View>
                                </View>

                                {/* fund portfolio section */}
                                <View style={[Styles.marginTop8]}>
                                    <View style={[Styles.marginBottom8]}>
                                        <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.lineHeight26, Styles.colorBlackTheme]}>
                                            Fund Portfolio
                                        </Text>
                                    </View>

                                    {/* holdings and sectors tab */}
                                    <FundPortfolio data={selectedPortfolio == 1 ? holdingsData : sectorData} />

                                    <View>
                                        {
                                            selectedPortfolio == 1 ? (
                                                <FlatList data={holdingsData}
                                                    keyExtractor={(item, i) => `key-${i}`}
                                                    showsVerticalScrollIndicator={false}
                                                    ItemSeparatorComponent={<View style={[Styles.borderBottomColorSoftPeachGrey, Styles.borderBottomWidth1]} />}
                                                    renderItem={({ item, index }) => {
                                                        return (
                                                            <PortFolioItem data={item} />
                                                        )
                                                    }}
                                                    ListEmptyComponent={() => {
                                                        return (
                                                            <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                                                No data found
                                                            </Text>
                                                        )
                                                    }}
                                                    ListFooterComponent={() => {
                                                        return (
                                                            <View>
                                                                {
                                                                    portfolioData?.holdings?.length > 5 &&
                                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                        onPress={() => setShowMore(!showMore)}
                                                                        style={[Styles.center]}>
                                                                        <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                                                            View {showMore ? 'less' : 'more'}
                                                                        </Text>
                                                                    </TouchableOpacity>
                                                                }

                                                            </View>
                                                        )
                                                    }} />
                                            ) : (
                                                <FlatList data={sectorData}
                                                    keyExtractor={(item, i) => `key-${i}`}
                                                    showsVerticalScrollIndicator={false}
                                                    ItemSeparatorComponent={<View style={[Styles.borderBottomColorSoftPeachGrey, Styles.borderBottomWidth1]} />}
                                                    renderItem={({ item, index }) => {
                                                        return (
                                                            <PortFolioItem data={item} />
                                                        )
                                                    }}
                                                    ListEmptyComponent={() => {
                                                        return (
                                                            <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                                                No data found
                                                            </Text>
                                                        )
                                                    }}
                                                    ListFooterComponent={() => {
                                                        return (
                                                            <View>
                                                                {
                                                                    portfolioData?.sector?.length > 5 &&
                                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                        onPress={() => setShowMore(!showMore)}
                                                                        style={[Styles.center]}>
                                                                        <Text style={[Styles.manropeRegular, Styles.colorGunSmokeGrey, Styles.fontSize14, Styles.lineHeight24]}>
                                                                            View {showMore ? 'less' : 'more'}
                                                                        </Text>
                                                                    </TouchableOpacity>
                                                                }
                                                            </View>
                                                        )
                                                    }} />
                                            )
                                        }
                                    </View>
                                </View>



                                {/* Fund Manageres */}
                                <View style={[Styles.marginTop16]}>
                                    <Text style={[Styles.manropeSemiBold, Styles.colorBlackTheme, Styles.fontSize18, Styles.lineHeight26]}>
                                        Fund Managers
                                    </Text>

                                    <View style={[Styles.row, Styles.flexWrap, Styles.marginTop8]}>
                                        {
                                            fundManagersList.map((item, index) => {
                                                return (
                                                    <View style={[Styles.marginRight8, Styles.marginBottom8]}
                                                        key={index}>
                                                        <Chip name={item}
                                                            type={2}
                                                            disabled={true} />
                                                    </View>
                                                )
                                            })
                                        }
                                    </View>
                                </View>
                            </View>
                            <Fragment>
                                <Accordion activeSections={activeSection}
                                    sections={detailsData}
                                    touchableComponent={View}
                                    renderHeader={_renderHeader}
                                    renderContent={_renderContent}
                                    onChange={_updateAccordian} />
                            </Fragment>
                        </ScrollView>

                        {/* primary button */}
                        {
                            canInvest == true &&
                            <View style={[Styles.backgroundColorWhite, Styles.row, Styles.width, Styles.paddingHorizontal16, Styles.marginVertical16]}>
                                <View style={[Styles.flexTwo, Styles.marginRight8]}>
                                    <LineButton label={'Start SIP'}
                                        disabled={sipDisable}
                                        loading={sipLoader}
                                        color={COLORS.PRIMARY_COLOR}
                                        onPress={() => _handleSipInvest()} />
                                </View>
                                <View style={[Styles.flexTwo, Styles.marginRight8]}>
                                    <PrimaryButton label='LUMPSUM'
                                        loading={apiLoader}
                                        disabled={investDisabled}
                                        type={2}
                                        onPress={() => _handleLumpsumInvest()} />
                                </View>
                            </View>
                        }
                    </View>
                )
            }

        </SafeAreaView>
    )
}