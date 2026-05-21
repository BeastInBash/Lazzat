import React, { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Briefcase,
  Check,
  Home,
  MapPin,
  Plus,
  Trash2,
  Users,
} from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProfileStackParamList } from '../../navigation/types';
import {
  Address,
  ADDRESS_LABEL_COLORS,
  AddressLabel,
  useAddress,
} from '../../context/AddressContext';
import Colors from '../../constant/colors';
import { useTheme } from '../../context/ThemeContext';

type Props = NativeStackScreenProps<ProfileStackParamList, 'AddressBook'>;

const LABEL_OPTIONS: AddressLabel[] = ['Home', 'Office', 'Friend', 'Custom'];

function labelIcon(label: AddressLabel, color: string, size = 18) {
  switch (label) {
    case 'Home':   return <Home      size={size} color={color} />;
    case 'Office': return <Briefcase size={size} color={color} />;
    case 'Friend': return <Users     size={size} color={color} />;
    case 'Custom': return <MapPin    size={size} color={color} />;
  }
}

// ─── Address Card ──────────────────────────────────────────────────────────

function AddressCard({
  address,
  onSetDefault,
  onDelete,
}: {
  address: Address;
  onSetDefault: () => void;
  onDelete: () => void;
}) {
  const styles = useStyles();
  const { color, bg } = ADDRESS_LABEL_COLORS[address.label];
  const displayLabel =
    address.label === 'Custom' && address.customLabel
      ? address.customLabel
      : address.label;

  return (
    <Pressable style={styles.card} onPress={onSetDefault}>
      <View style={[styles.cardIconCircle, { backgroundColor: bg }]}>
        {labelIcon(address.label, color, 20)}
      </View>

      <View style={styles.cardInfo}>
        <View style={styles.cardLabelRow}>
          <Text style={styles.cardLabel}>{displayLabel}</Text>
          {address.isDefault && (
            <View style={styles.defaultBadge}>
              <Text style={styles.defaultBadgeText}>Default</Text>
            </View>
          )}
        </View>
        <Text style={styles.cardStreet} numberOfLines={1}>{address.street}</Text>
        {address.city ? (
          <Text style={styles.cardCity} numberOfLines={1}>{address.city}</Text>
        ) : null}
      </View>

      <Pressable style={styles.deleteBtn} onPress={onDelete} hitSlop={8}>
        <Trash2 size={18} color={Colors.status.danger} />
      </Pressable>
    </Pressable>
  );
}

// ─── Screen ────────────────────────────────────────────────────────────────

export default function AddressBookScreen({ navigation }: Props) {
  const { addresses, addAddress, setDefault, removeAddress } = useAddress();
  const { colors } = useTheme();
  const styles = useStyles();

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState<AddressLabel>('Home');
  const [customLabel, setCustomLabel] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');

  const resetForm = () => {
    setSelectedLabel('Home');
    setCustomLabel('');
    setStreet('');
    setCity('');
  };

  const openModal = () => {
    resetForm();
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!street.trim()) {
      Alert.alert('Missing Info', 'Please enter a street address.');
      return;
    }
    if (selectedLabel === 'Custom' && !customLabel.trim()) {
      Alert.alert('Missing Info', 'Please enter a label for this address.');
      return;
    }
    await addAddress({
      label: selectedLabel,
      customLabel: selectedLabel === 'Custom' ? customLabel.trim() : '',
      street: street.trim(),
      city: city.trim(),
    });
    setModalVisible(false);
  };

  const handleDelete = (address: Address) => {
    const name =
      address.label === 'Custom' && address.customLabel
        ? address.customLabel
        : address.label;
    Alert.alert('Remove Address', `Remove "${name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeAddress(address.id) },
    ]);
  };

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: colors.header }}>
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backBtn} hitSlop={8}>
            <ArrowLeft size={22} color={colors.text.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>Saved Addresses</Text>
          <View style={{ width: 38 }} />
        </View>
      </SafeAreaView>

      {addresses.length === 0 ? (
        <View style={styles.emptyState}>
          <MapPin size={60} color={Colors.neutral[200]} />
          <Text style={styles.emptyTitle}>No saved addresses</Text>
          <Text style={styles.emptySubtitle}>
            Add your home, office, or favourite spots for quick delivery
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {addresses.map(addr => (
            <AddressCard
              key={addr.id}
              address={addr}
              onSetDefault={() => setDefault(addr.id)}
              onDelete={() => handleDelete(addr)}
            />
          ))}
          <View style={{ height: 100 }} />
        </ScrollView>
      )}

      <Pressable style={styles.addFab} onPress={openModal}>
        <Plus size={22} color="#fff" />
        <Text style={styles.addFabText}>Add Address</Text>
      </Pressable>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setModalVisible(false)} />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalSheetWrap}
        >
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>New Address</Text>

            <Text style={styles.formLabel}>Label</Text>
            <View style={styles.labelRow}>
              {LABEL_OPTIONS.map(lbl => {
                const active = selectedLabel === lbl;
                const { color, bg } = ADDRESS_LABEL_COLORS[lbl];
                return (
                  <Pressable
                    key={lbl}
                    style={[
                      styles.labelPill,
                      active && { backgroundColor: bg, borderColor: color },
                    ]}
                    onPress={() => setSelectedLabel(lbl)}
                  >
                    {labelIcon(lbl, active ? color : colors.text.muted, 14)}
                    <Text style={[styles.labelPillText, active && { color }]}>{lbl}</Text>
                    {active && <Check size={13} color={color} />}
                  </Pressable>
                );
              })}
            </View>

            {selectedLabel === 'Custom' && (
              <>
                <Text style={styles.formLabel}>Custom Label</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Gym, Parents' House"
                  placeholderTextColor={colors.text.muted}
                  value={customLabel}
                  onChangeText={setCustomLabel}
                  returnKeyType="next"
                />
              </>
            )}

            <Text style={styles.formLabel}>Street Address</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 123 MG Road"
              placeholderTextColor={colors.text.muted}
              value={street}
              onChangeText={setStreet}
              returnKeyType="next"
            />

            <Text style={styles.formLabel}>City</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Lucknow"
              placeholderTextColor={colors.text.muted}
              value={city}
              onChangeText={setCity}
              returnKeyType="done"
              onSubmitEditing={handleSave}
            />

            <Pressable style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>Save Address</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

// ─── Shared styles hook ────────────────────────────────────────────────────

function useStyles() {
  const { colors } = useTheme();
  return useMemo(() => StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.screen,
    },
    header: {
      height: 52,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      backgroundColor: colors.header,
      borderBottomWidth: 1,
      borderBottomColor: colors.border.light,
    },
    backBtn: {
      width: 38,
      height: 38,
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerTitle: {
      flex: 1,
      textAlign: 'center',
      fontSize: 17,
      fontWeight: '700',
      color: colors.text.primary,
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 40,
      gap: 12,
    },
    emptyTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: colors.text.primary,
      marginTop: 8,
    },
    emptySubtitle: {
      fontSize: 14,
      color: colors.text.muted,
      textAlign: 'center',
      lineHeight: 20,
    },
    scrollContent: {
      paddingTop: 16,
      paddingHorizontal: 14,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 14,
      marginBottom: 12,
      gap: 14,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.07,
      shadowRadius: 5,
      elevation: 2,
    },
    cardIconCircle: {
      width: 44,
      height: 44,
      borderRadius: 22,
      justifyContent: 'center',
      alignItems: 'center',
    },
    cardInfo: {
      flex: 1,
      gap: 2,
    },
    cardLabelRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    cardLabel: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.text.primary,
    },
    defaultBadge: {
      backgroundColor: Colors.primary[100],
      borderRadius: 8,
      paddingHorizontal: 8,
      paddingVertical: 2,
    },
    defaultBadgeText: {
      fontSize: 11,
      fontWeight: '600',
      color: Colors.primary[600],
    },
    cardStreet: {
      fontSize: 13,
      color: colors.text.secondary,
    },
    cardCity: {
      fontSize: 12,
      color: colors.text.muted,
    },
    deleteBtn: {
      padding: 4,
    },
    addFab: {
      position: 'absolute',
      bottom: 28,
      alignSelf: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      backgroundColor: Colors.primary[600],
      borderRadius: 28,
      paddingHorizontal: 24,
      paddingVertical: 14,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 6,
    },
    addFabText: {
      fontSize: 15,
      fontWeight: '700',
      color: '#fff',
    },
    modalBackdrop: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalSheetWrap: {
      justifyContent: 'flex-end',
    },
    modalSheet: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingHorizontal: 20,
      paddingBottom: 36,
      paddingTop: 12,
      gap: 4,
    },
    modalHandle: {
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border.light,
      alignSelf: 'center',
      marginBottom: 16,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.text.primary,
      marginBottom: 12,
    },
    formLabel: {
      fontSize: 13,
      fontWeight: '600',
      color: colors.text.secondary,
      marginTop: 12,
      marginBottom: 6,
    },
    labelRow: {
      flexDirection: 'row',
      gap: 8,
      flexWrap: 'wrap',
    },
    labelPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: 12,
      paddingVertical: 7,
      borderRadius: 20,
      borderWidth: 1.5,
      borderColor: colors.border.light,
      backgroundColor: colors.card,
    },
    labelPillText: {
      fontSize: 13,
      fontWeight: '500',
      color: colors.text.muted,
    },
    input: {
      height: 46,
      borderWidth: 1.5,
      borderColor: colors.border.light,
      borderRadius: 12,
      paddingHorizontal: 14,
      fontSize: 14,
      color: colors.text.primary,
      backgroundColor: colors.input,
    },
    saveBtn: {
      marginTop: 20,
      height: 50,
      backgroundColor: Colors.primary[600],
      borderRadius: 14,
      justifyContent: 'center',
      alignItems: 'center',
    },
    saveBtnText: {
      fontSize: 16,
      fontWeight: '700',
      color: '#fff',
    },
  }), [colors]);
}
