
/*
 *   File : countries-dropdown.js
 *   Author URI : https://evoqins.com
 *   Description : Dropdown component for countries
 *   Integrations : null
 *   Version : v1.1
 */
import React, { useState, useEffect, memo, useCallback } from "react";
import { View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback, FlatList, KeyboardAvoidingView, Platform, TextInput } from "react-native";

// manual imports
import { Styles, CONSTANTS, COLORS } from "../../../Theme";

export default memo(CountriesDropdown);
function CountriesDropdown(props) {
    
    // //useState variables
    const [data, setData] = useState(props.data);
    const [selectedId, setSelectedId] = useState(props.selectedId);
    const [label, setLabel] = useState(props.label);
    const [value, setValue] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        setSelectedId(props.selectedId);
        setData(props.data);
        if (props.selectedId == null) {
            setLabel(props.label);
            setValue('');
        } else {
            let index = props.data.findIndex((item, ind) => item.id == props.selectedId);
            if (index != -1) {
                setLabel(props.data[index].name);
                setValue(props.data[index].name);
            }
        }
    }, [props.selectedId, props.data]);

    // Search Phone number
    useEffect(() => {
        _handleSearch();
    }, [searchQuery]);

    const _handleSearch = () => {
        if (searchQuery != '') {
            let filter_data = props.data.filter((item) => {
                return item.name.toLowerCase().includes(searchQuery.toLowerCase());
            });
            setData(filter_data);
        } else {
            setData(props.data);
        }
    }

    //close modal
    const _onClose = () => {
        setShowModal(false);
    }

    const _handleSelect = (item) => {
        props.onSelect(item.id, true);
        setSearchQuery('');
        setShowModal(false);
    }

    return (
        <View>

            {/* name of the textinput */}
            <View style={[Styles.marginBottom8]}>
                <Text style={[Styles.manropeSemiBold, Styles.fontSize14, Styles.lineHeight24, Styles.colorSecondary]}>
                    {props.name}
                    {(props.isMandatory == true) &&
                        <Text style={[Styles.colorRed]}>*</Text>
                    }
                </Text>
            </View>

            {/* placeholder name */}
            {/* <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity7}
                onPress={() => setShowModal(true)}>
                <View style={[Styles.paddingVertical16, Styles.row, Styles.paddingHorizontal16, Styles.borderWidth1, Styles.borderColorLiteDarkGreyish, Styles.activeOpacity, Styles.spaceBetween, Styles.borderRadius8, Styles.backgroundColorWhite]}>
                    <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.lineHeight20, props.id == selectedId ? Styles.colorGeyserGrey : Styles.colorBlackTheme]}>
                        {label}
                    </Text>

                    <Icon name={'chevron-right'}
                        size={CONSTANTS.Width14}
                        color={COLORS.THEME_BLACK}
                        style={[Styles.transForm90]} />

                </View>
            </TouchableOpacity> */}

            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity7}
                onPress={() => setShowModal(true)}>
                <TextInput value={value}
                    placeholder={label}
                    placeholderTextColor={COLORS.LIGHT_SILVER}
                    editable={false}
                    style={[Styles.fullWidth, Styles.height52, Styles.backgroundColorWhite, Styles.colorBlackTheme, Styles.manropeRegular, Styles.fontSize14, Styles.borderRadius8, Styles.borderWidth1, Styles.borderColorLiteLightGreyish, Styles.paddingHorizontal16]}
                    pointerEvents='none' />

                <View style={[Styles.position, Styles.alignSelfFlexEnd, Styles.paddingHorizontal16, Styles.paddingVertical18]}>
                    <Icon name={'chevron-right'}
                        size={CONSTANTS.Width14}
                        color={COLORS.THEME_BLACK}
                        style={[Styles.transForm90]} />
                </View>
            </TouchableOpacity>

            {
                showModal == true &&
                <Modal statusBarTranslucent
                    animationType={"fade"}
                    transparent={true}
                    visible={showModal}
                    onRequestClose={() => _onClose()}>
                    <KeyboardAvoidingView style={[Styles.flexGrowOne]}
                        enabled={true}
                        behavior={Platform.OS == 'ios' ? null : 'height'}>

                        {/* name of the  dropdown and list*/}
                        <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorModal]}>
                            <View style={[Styles.backgroundColorWhite, Styles.fullHeight80, Styles.paddingTop16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}>

                                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16, Styles.paddingBottom20]}>
                                    <Text style={[Styles.manropeSemiBold, Styles.fontSize18, Styles.colorBlack, Styles.lineHeight24]}>
                                        {props.name}
                                    </Text>
                                    <Icon name={'close'}
                                        onPress={() => _onClose()}
                                        size={CONSTANTS.Width22}
                                        color={COLORS.THEME_BLACK} />
                                </View>

                                {/* inputbox to search country */}
                                <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16]}>
                                    <View style={[Styles.backgroundColorWhite, Styles.colorBlackTheme, Styles.borderWidth1, Styles.borderRadius8, Styles.borderColorLiteDarkGreyish, Styles.paddingHorizontal10, Styles.alignItemsCenter, Styles.row, Styles.spaceBetween]}>
                                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                                            <Icon name="search"
                                                size={CONSTANTS.Width14}
                                                color={COLORS.BLACK} />

                                            <TextInput style={[Styles.manropeRegular, Styles.fontSize14, Styles.colorBlack, Styles.marginLeft10, Styles.marginRight10, Styles.height44, Styles.fullWidth80]}
                                                caretHidden={false}
                                                contextMenuHidden={true}
                                                autoFocus={true}
                                                autoCorrect={false}
                                                spellCheck={false}
                                                returnKeyType={'search'}
                                                selectionColor={COLORS.PRIMARY_COLOR}
                                                cursorColor={COLORS.PRIMARY_COLOR}
                                                value={searchQuery}
                                                placeholder={'Search your country'}
                                                placeholderTextColor={COLORS.LIGHT_SILVER}
                                                autoCapitalize={'sentences'}
                                                onChangeText={text => setSearchQuery(text)} />
                                        </View>

                                        {/* close button */}
                                        {
                                            searchQuery != '' && searchQuery != null &&
                                            <TouchableOpacity style={[Styles.justifyCenter, Styles.borderRadius10, Styles.alignItemsCenter, Styles.heightWidth20, Styles.backgroundColorGreyWhite, Styles.marginRight10]}
                                                activeOpacity={CONSTANTS.activeOpacity}
                                                onPress={() => setSearchQuery('')}>
                                                <Icon name="close"
                                                    size={CONSTANTS.Width14}
                                                    color={COLORS.SECONDARY_COLOR} />
                                            </TouchableOpacity>
                                        }
                                    </View>
                                </View>

                                <FlatList data={data}
                                    vertical={true}
                                    showsVerticalScrollIndicator={false}
                                    keyExtractor={(item, i) => `key-${i}`}
                                    contentContainerStyle= {Styles.paddingBottom32}
                                    keyboardShouldPersistTaps={'always'}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity7}
                                                accessibilityRole="button"
                                                // Announces "selected, ..." to screen readers — colorblind /
                                                // low-vision users who use VoiceOver/TalkBack get an explicit
                                                // state instead of relying on visual cues alone.
                                                accessibilityState={{ selected: item.id == props.selectedId }}
                                                style={[
                                                    Styles.row,
                                                    Styles.spaceBetween,
                                                    Styles.alignItemsCenter,
                                                    // Selection background: was backgroundColorLightBlue (#F6F6FF —
                                                    // effectively invisible against the white modal). Lavender Light
                                                    // Blue (#DEDFFF) is in-palette and clearly readable for older
                                                    // users without breaking the brand look.
                                                    item.id == props.selectedId ? Styles.backgroundColorLavenderLightBlue : Styles.backgroundColorWhite,
                                                    // Left-edge accent bar — a pure SHAPE cue, immune to every
                                                    // colorblindness type AND to grayscale (where the lavender
                                                    // tint above has only ~1.06:1 luminance contrast). 4px is
                                                    // always present (transparent when unselected) so the row
                                                    // text doesn't shift horizontally on select.
                                                    { borderLeftWidth: 4, borderLeftColor: item.id == props.selectedId ? COLORS.PRIMARY_COLOR : 'transparent' },
                                                    Styles.paddingVertical12,
                                                ]}
                                                onPress={() => _handleSelect(item)}>
                                                <Text style={[
                                                    Styles.manropeRegular,
                                                    Styles.fontSize16,
                                                    Styles.paddingHorizontal16,
                                                    // Bold + primary color when selected, so the active row reads
                                                    // distinctly even on monochrome / low-contrast displays.
                                                    item.id == props.selectedId ? Styles.manropeBold : null,
                                                    item.id == props.selectedId ? Styles.colorPrimary : Styles.colorDarkQuartz,
                                                    Styles.lineHeight24,
                                                ]}>
                                                    {item.name}
                                                </Text>
                                                {
                                                    (item.id == props.selectedId) &&
                                                    <Icon name="done"
                                                        style={[Styles.paddingRight16]}
                                                        size={CONSTANTS.Width18}
                                                        color={COLORS.PRIMARY_COLOR} />
                                                }
                                            </TouchableOpacity>
                                        )
                                    }} />

                            </View>
                        </View>
                    </KeyboardAvoidingView>
                </Modal>
            }

            {/* error */}
            <View style={[Styles.height24]}>
                {
                    props.error.length != 0 &&
                    <Text style={[Styles.manropeRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRed]}
                        numberOfLines={1}>
                        {'* '}{props.error}
                    </Text>
                }
            </View>
        </View>
    );
}

