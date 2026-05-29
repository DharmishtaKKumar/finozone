/*
 *   File : dropdown-input.js
 *   Author URI : https://evoqins.com
 *   Description : Dropdown component
 *   Integrations : null
 *   Version : v1.1
 */
import React, {useState, useEffect, memo, useRef} from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  FlatList,
  Keyboard,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

// manual imports
import {Styles, CONSTANTS, COLORS} from '../../../Theme';

export default memo(DropdownList);
function DropdownList(props) {
  // reference variables
  const searchRef = useRef();

  // navigation declaration
  const navigation = useNavigation();

  // useState variables
  const [data, setData] = useState(props.data);
  const [selectedId, setSelectedId] = useState(props.selectedId);
  const [label, setLabel] = useState(props.label);
  const [value, setValue] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState(0);

  useEffect(() => {
    const keyboardWillShowListener = Keyboard.addListener(
      'keyboardDidShow',
      e => {
        setKeyboardOffsetHeight(e.endCoordinates.height);
      },
    );
    const keyboardWillHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardOffsetHeight(0);
      },
    );
    return () => {
      keyboardWillHideListener.remove();
      keyboardWillShowListener.remove();
    };
  }, []);

  useEffect(() => {
    if (props.type == undefined) {
      setData(props.data);
      setSelectedId(props.selectedId);
      if (props.selectedId == null) {
        setLabel(props.label);
        setValue('');
      } else if (
        props.selectedId &&
        typeof props.selectedId === 'string' &&
        props.selectedId.trim() !== ''
      ) {
        setValue(props.selectedId);
      } else {
        let index = props?.data?.findIndex(
          (item, ind) => item.id == props.selectedId,
        );
        if (index != undefined) {
          if (index != -1) {
            setLabel(
              props?.data[index].display_name
                ? props?.data[index].display_name
                : props?.data[index].reason,
            );
            setValue(
              props?.data[index].display_name
                ? props?.data[index].display_name
                : props?.data[index].reason,
            );
          }
        }
      }
    } else {
      setData(props.data);
      setSelectedId(props.selectedId.id);
      if (props.selectedId.id == null) {
        console.log('12');

        setLabel(props.label);
        setValue(props.selectedId.name);
      } else if (
        props.selectedId.id &&
        typeof props.selectedId.id === 'string' &&
        props.selectedId.name.trim() !== ''
      ) {
        setValue(props.selectedId.name);
      } else {
        let index = props?.data?.findIndex(
          (item, ind) => item.id == props.selectedId.id,
        );
        if (index != undefined) {
          if (index != -1) {
            setLabel(props?.data[index].display_name);
            setValue(props?.data[index].display_name);
          }
        }
      }
    }
  }, [props.selectedId, props?.data, props.type]);

  //close modal
  const _onClose = () => {
    setShowModal(false);
    setData(props.data);
    setSearchQuery('');
  };

  //Function to select the item
  const _handleSelect = item => {
    Keyboard.dismiss();
    props.onSelect(
      item.id,
      true,
      item.display_name ? item.display_name : item.reason,
    );
    setSearchQuery('');
    setShowModal(false);
  };

  // Function - handling countries search
  const _handleSearch = val => {
    console.log('val:::: ==:', val);

    setSearchQuery(val);
    if (searchQuery.length < val.length) {
      let new_text_value = val;
      console.log('new_text_value::', new_text_value);

      let filtered_list = data.filter(item =>
        item.display_name.toLowerCase().includes(new_text_value.toLowerCase()),
      );
      if (filtered_list.length == []) {
        let created_list = [{display_name: new_text_value, id: null}];
        setData(created_list);
      } else {
        setData(filtered_list);
      }
      // const exists = props.data.filter(item => item.display_name.toLowerCase().includes(val.toLowerCase()) == new_text_value);

      // console.log('exists:', exists.length);

      // if (!exists.length == 0) {
      //     console.log('898');

      //     let created_list = [{ display_name: new_text_value, id: null }];
      //     console.log('created_list:, created_list');

      //     setData(created_list);
      // } else {
      //     console.log('jk');

      //     let filtered_list = data.filter((item) => item.display_name.toLowerCase().includes(new_text_value.toLowerCase()));
      //     console.log('filtered_list:', filtered_list);

      //     setData(filtered_list);
      // }
    } else {
      setData(props.data);
    }
  };

  // Function - handle query entered
  const _handleQuery = () => {
    setSearchQuery('');
    setData(props.data);
  };

  return (
    <View>
      {/* name of the textinput */}
      <View style={[Styles.marginBottom8]}>
        <Text
          style={[
            Styles.manropeSemiBold,
            Styles.fontSize14,
            Styles.lineHeight24,
            Styles.colorSecondaryGrey,
          ]}>
          {props.name}
          {props.isMandatory == true && (
            <Text style={[Styles.colorRed]}>*</Text>
          )}
        </Text>
      </View>

      {/* placeholder name */}
      <TouchableOpacity
        activeOpacity={CONSTANTS.activeOpacity7}
        disabled={props.disabled && props.disabled}
        onPress={() => setShowModal(true)}>
        <TextInput
          value={value}
          placeholder={label}
          placeholderTextColor={COLORS.LIGHT_SILVER}
          editable={false}
          style={[
            Styles.fullWidth,
            Styles.height52,
            Styles.backgroundColorWhite,
            Styles.colorBlackTheme,
            Styles.manropeRegular,
            Styles.fontSize14,
            Styles.borderRadius8,
            Styles.borderWidth1,
            Styles.borderColorLiteLightGreyish,
            Styles.paddingHorizontal16,
          ]}
          pointerEvents="none"
        />

        <View
          style={[
            Styles.position,
            Styles.alignSelfFlexEnd,
            Styles.paddingHorizontal16,
            Styles.paddingVertical18,
          ]}>
          {props.loader == true ? (
            <ActivityIndicator
              color={COLORS.THEME_BLACK}
              size={CONSTANTS.Width14}
            />
          ) : (
            <Icon
              name={'chevron-right'}
              size={CONSTANTS.Width14}
              color={COLORS.THEME_BLACK}
              style={[Styles.transForm90]}
            />
          )}
        </View>
      </TouchableOpacity>

      {showModal == true && (
        <Modal
          statusBarTranslucent
          animationType={'fade'}
          transparent={true}
          visible={showModal}
          onRequestClose={() => _onClose()}>
          <TouchableWithoutFeedback>
            <View style={[Styles.backgroundColorModal, Styles.flexOne]} />
          </TouchableWithoutFeedback>

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
            enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
            style={[Styles.flexOne, Styles.backgroundColorBlur]}
            keyboardShouldPersistTaps={'always'}>
            {/* name of the  dropdown and list*/}
            <View
              style={[
                Styles.flexOne,
                Styles.justifyFlexEnd,
                Styles.backgroundColorModal,
                Styles.maxHeightkFull75,
              ]}>
              <View
                style={[
                  Styles.backgroundColorWhite,
                  Styles.paddingTop16,
                  Styles.paddingBottom24,
                  Styles.borderTopLeftRadius16,
                  Styles.borderTopRightRadius16,
                ]}>
                <View
                  style={[
                    Styles.row,
                    Styles.spaceBetween,
                    Styles.paddingHorizontal16,
                    Styles.paddingBottom20,
                  ]}>
                  <Text
                    style={[
                      Styles.manropeSemiBold,
                      Styles.fontSize18,
                      Styles.colorBlackTheme,
                      Styles.lineHeight24,
                    ]}>
                    {props.name}
                  </Text>
                  <Icon
                    name={'close'}
                    onPress={() => _onClose()}
                    size={CONSTANTS.Width22}
                    color={COLORS.THEME_BLACK}
                  />
                </View>

                {props.searchInput == true && (
                  <View
                    style={[
                      Styles.rowCenter,
                      Styles.marginHorizontal16,
                      Styles.width328,
                      Styles.height40,
                      Styles.borderRadius12,
                      Styles.paddingHorizontal16,
                      Styles.borderWidth1,
                      Styles.marginBottom16,
                      isSearchFocused
                        ? [Styles.borderColorDarkerishGrey]
                        : [Styles.borderColorGrey77],
                    ]}>
                    <Icon
                      name="search"
                      size={CONSTANTS.Width14}
                      color={COLORS.BLACK}
                    />

                    <TextInput
                      style={[
                        Styles.flexOne,
                        Styles.height40,
                        Styles.lineHeight17,
                        Styles.marginTop4,
                        Styles.marginLeft8,
                        Styles.fontSize12,
                        Styles.manropeRegular,
                        Styles.colorBlack,
                      ]}
                      allowFontScaling={false}
                      value={searchQuery}
                      ref={searchRef}
                      returnKeyType={'done'}
                      keyboardType={'default'}
                      placeholder={'Search by city name'}
                      selectionColor={COLORS.DARKISH_GREY}
                      placeholderTextColor={COLORS.LIGHT_GREY}
                      cursorColor={COLORS.PRIMARY_COLOR}
                      onFocus={() => setIsSearchFocused(true)}
                      onBlur={() => setIsSearchFocused(false)}
                      onSubmitEditing={() => searchRef.current.blur()}
                      onChangeText={val => _handleSearch(val)}
                    />

                    {searchQuery != null && searchQuery.length != 0 && (
                      <View>
                        <TouchableOpacity
                          activeOpacity={CONSTANTS.activeOpacity}
                          hitSlop={{
                            bottom: 10,
                            left: 10,
                            right: 10,
                            top: 10,
                          }}
                          onPress={() => _handleQuery('', true)}>
                          <Icon
                            name={'close'}
                            size={CONSTANTS.Width14}
                            color={COLORS.BLACK}
                            style={[Styles.marginLeft8]}
                          />
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                )}

                <FlatList
                  data={data}
                  vertical={true}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps={'always'}
                  contentContainerStyle= {Styles.paddingBottom24}
                  keyExtractor={(item, i) => `key-${i}`}
                  renderItem={({item, index}) => {
                    return (
                      // Selection of item — four independent visual channels so
                      // the active row reads on monochrome / low-contrast
                      // screens and for users with any colorblindness type.
                      // Matches the treatment in countries-dropdown.js.
                      <TouchableOpacity
                        activeOpacity={CONSTANTS.activeOpacity7}
                        accessibilityRole="button"
                        accessibilityState={{ selected: item.id == props.selectedId }}
                        style={[
                          Styles.row,
                          Styles.spaceBetween,
                          Styles.alignItemsCenter,
                          // Was backgroundColorSnowSolid (#FFF6F6) — effectively
                          // invisible against the white modal. Lavender Light
                          // Blue (#DEDFFF) is in-palette and clearly readable.
                          item.id == props.selectedId
                            ? Styles.backgroundColorLavenderLightBlue
                            : Styles.backgroundColorWhite,
                          // 4px primary-color left bar — pure shape cue,
                          // immune to every colorblindness type. Always present
                          // (transparent when unselected) so row text doesn't
                          // shift horizontally on select.
                          { borderLeftWidth: 4, borderLeftColor: item.id == props.selectedId ? COLORS.PRIMARY_COLOR : 'transparent' },
                          Styles.paddingVertical12,
                        ]}
                        onPress={() => _handleSelect(item)}>
                        <Text
                          style={[
                            Styles.fontSize16,
                            Styles.paddingHorizontal16,
                            item.id == props.selectedId
                              ? [Styles.colorPrimary, Styles.manropeSemiBold]
                              : [Styles.colorDarkQuartz, Styles.manropeRegular],
                            Styles.lineHeight24,
                          ]}>
                          {item.display_name ? item.display_name : item.reason}
                        </Text>

                        {item.id == props.selectedId && (
                          <Icon
                            name="done"
                            style={[Styles.paddingRight16]}
                            size={CONSTANTS.Width18}
                            color={COLORS.PRIMARY_COLOR}
                          />
                        )}
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
      )}

      {/* error */}
      <View style={[Styles.height24]}>
        {props.error && props.error.length != 0 && (
          <Text
            style={[
              Styles.manropeRegular,
              Styles.fontSize12,
              Styles.lineHeight20,
              Styles.colorRed,
            ]}
            numberOfLines={1}>
            {'* '}
            {props.error}
          </Text>
        )}
      </View>
    </View>
  );
}

// create default props for data and selectedId
