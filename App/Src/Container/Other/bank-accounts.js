/*
 *   File : bank-accounts.js
 *   Author URI : https://evoqins.com
 *   Description : list all customer banks, set one as primary, add another
 *   Integrations : react-native-toast-message
 *   Version : v1.0
 */

import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

import { CONSTANTS, Styles, COLORS } from '../../../Theme';
import { CustomNavBar } from '../../Components/Header';
import { Service } from '../../../Service';

const MAX_BANKS = 3;

export default function BankAccounts() {
  const navigation = useNavigation();

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [banks, setBanks] = useState([]);
  // Per-bank "set-as-primary in progress" indicator; keyed by bank.id.
  const [setPrimaryInflight, setSetPrimaryInflight] = useState(null);

  const _loadBanks = async ({ isRefresh = false } = {}) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      const response = await Service(true, 'profile/v2/bank/list', null);
      if (response?.status_code === 200) {
        setBanks(Array.isArray(response.data) ? response.data : []);
      } else if (response?.status_code === 400) {
        // ERR_NO_DATA_FOUND — treat as empty list, not an error.
        setBanks([]);
      } else {
        Toast.show({ type: 'failure', text1: response?.message || 'Could not load banks' });
      }
    } catch (e) {
      Toast.show({ type: 'failure', text1: 'Could not load banks' });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Refresh on every focus — newly added banks via update-bank should show up
  // when the user returns to this screen.
  useFocusEffect(
    useCallback(() => {
      _loadBanks();
    }, []),
  );

  // If the customer has exactly one bank, it should be primary by default.
  useEffect(() => {
    if (banks.length === 1 && !banks[0].primary) {
      _setPrimary(banks[0]);
    }
  }, [banks]);

  const _setPrimary = async (bank) => {
    if (bank.primary) return;
    try {
      setSetPrimaryInflight(bank.id);
      const response = await Service(false, 'profile/v2/bank/set-primary', {
        bank_id: bank.id,
      });
      if (response?.status_code === 200) {
        Toast.show({ type: 'success', text1: `${bank.name} set as primary` });
        // Optimistic local update so the pill reflects the change immediately.
        setBanks((prev) =>
          prev.map((b) => ({ ...b, primary: b.id === bank.id })),
        );
      } else {
        Toast.show({ type: 'failure', text1: response?.message || 'Could not set primary' });
      }
    } catch (e) {
      Toast.show({ type: 'failure', text1: 'Could not set primary' });
    } finally {
      setSetPrimaryInflight(null);
    }
  };

  const _goAddBank = () => {
    // Reuse the same form as update-bank but in add-mode — the form submits to
    // POST profile/v2/bank/add-bank instead of /bank/update so the existing
    // banks aren't displaced.
    navigation.navigate('updateBank', { data: null, mode: 'add' });
  };

  const renderBankRow = (bank) => {
    const isPrimary = !!bank.primary;
    const isBusy = setPrimaryInflight === bank.id;
    return (
      <View
        key={`bank-${bank.id}`}
        style={[
          Styles.backgroundColorWhite,
          Styles.borderRadius16,
          Styles.borderWidth1,
          Styles.borderColorGreyishWhite,
          { padding: 16, marginBottom: 12 },
        ]}>
        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
          <View style={{ flex: 1 }}>
            <Text style={[Styles.fontSize16, Styles.manropeSemiBold, Styles.colorBlackTheme]}>
              {bank.name || 'Bank'}
            </Text>
            {!!bank.branch_name && (
              <Text style={[Styles.fontSize12, Styles.manropeRegular, Styles.colorSecondaryGrey, { marginTop: 2 }]}>
                {bank.branch_name}
              </Text>
            )}
          </View>
          {isPrimary ? (
            <View
              style={{
                backgroundColor: COLORS.PRIMARY_COLOR,
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 12,
              }}>
              <Text style={[Styles.fontSize11, Styles.manropeSemiBold, { color: COLORS.WHITE }]}>
                Primary
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => _setPrimary(bank)}
              activeOpacity={CONSTANTS.activeOpacity}
              disabled={isBusy}
              style={{
                borderWidth: 1,
                borderColor: COLORS.PRIMARY_COLOR,
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 12,
                opacity: isBusy ? 0.6 : 1,
              }}>
              <Text style={[Styles.fontSize11, Styles.manropeSemiBold, Styles.colorPrimary]}>
                {isBusy ? 'Setting…' : 'Set as primary'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {bank.verified === true ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
            <Text style={[Styles.fontSize11, Styles.manropeSemiBold, { color: '#22C55E' }]}>
              Verified
            </Text>
          </View>
        ) : bank.verified === false ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
            <Text style={[Styles.fontSize11, Styles.manropeSemiBold, { color: '#F59E0B' }]}>
              Verification pending
            </Text>
          </View>
        ) : null}

        <View style={{ marginTop: 12 }}>
          <Text style={[Styles.fontSize12, Styles.manropeRegular, Styles.colorSecondaryGrey]}>
            Account
          </Text>
          <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.colorBlackTheme]}>
            {bank.masked_account_number || '—'}
          </Text>
        </View>

        <View style={[Styles.row, Styles.spaceBetween, { marginTop: 8 }]}>
          <View style={{ flex: 1 }}>
            <Text style={[Styles.fontSize12, Styles.manropeRegular, Styles.colorSecondaryGrey]}>
              IFSC
            </Text>
            <Text style={[Styles.fontSize14, Styles.manropeMedium, Styles.colorBlackTheme]}>
              {bank.ifsc || '—'}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[Styles.fontSize12, Styles.manropeRegular, Styles.colorSecondaryGrey]}>
              Type
            </Text>
            <Text style={[Styles.fontSize14, Styles.manropeMedium, Styles.colorBlackTheme]}>
              {bank.account_type || '—'}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLightBlue]} edges={CONSTANTS.edges}>
      <View style={[Styles.paddingHorizontal16]}>
        <CustomNavBar navigationEnabled={true} title={'Bank accounts'} />
      </View>

      {loading ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
        </View>
      ) : (
        <ScrollView
          style={[Styles.flexOne]}
          contentContainerStyle={[Styles.paddingHorizontal16, { paddingBottom: 24 }]}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={() => _loadBanks({ isRefresh: true })} />
          }>
          {banks.length === 0 ? (
            <View style={[Styles.alignItemsCenter, { paddingTop: 48 }]}>
              <Text style={[Styles.fontSize14, Styles.manropeRegular, Styles.colorSecondaryGrey]}>
                No bank accounts yet.
              </Text>
            </View>
          ) : (
            banks.map(renderBankRow)
          )}

          {banks.length < MAX_BANKS && (
            <TouchableOpacity
              onPress={_goAddBank}
              activeOpacity={CONSTANTS.activeOpacity}
              style={{
                marginTop: 12,
                paddingVertical: 14,
                borderRadius: 12,
                borderWidth: 1,
                borderStyle: 'dashed',
                borderColor: COLORS.PRIMARY_COLOR,
                alignItems: 'center',
              }}>
              <Text style={[Styles.fontSize14, Styles.manropeSemiBold, Styles.colorPrimary]}>
                + Add another bank
              </Text>
            </TouchableOpacity>
          )}

          {banks.length >= MAX_BANKS && (
            <Text style={[Styles.fontSize12, Styles.manropeRegular, Styles.colorSecondaryGrey, { textAlign: 'center', marginTop: 12 }]}>
              You've added the maximum of {MAX_BANKS} banks.
            </Text>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
