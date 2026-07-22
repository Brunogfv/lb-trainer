import { View, Text, TouchableOpacity, StyleSheet, Modal, FlatList } from 'react-native';
import { useState } from 'react';
import { colors, spacing, borderRadius } from '@/constants/theme';

interface PickerOption {
  label: string;
  value: string;
}

interface PickerProps {
  options: PickerOption[];
  selectedValue: string;
  onSelect: (value: any) => void;
  placeholder?: string;
}

export function Picker({ options, selectedValue, onSelect, placeholder }: PickerProps) {
  const [visible, setVisible] = useState(false);
  const selected = options.find((o) => o.value === selectedValue);

  return (
    <View>
      <TouchableOpacity style={styles.trigger} onPress={() => setVisible(true)} activeOpacity={0.7}>
        <Text style={[styles.triggerText, !selected && styles.placeholder]}>
          {selected ? selected.label : placeholder || 'Selecione...'}
        </Text>
        <Text style={styles.arrow}>▼</Text>
      </TouchableOpacity>

      <Modal visible={visible} transparent animationType="fade">
        <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={() => setVisible(false)}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Selecione</Text>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.option, item.value === selectedValue && styles.optionSelected]}
                  onPress={() => { onSelect(item.value); setVisible(false); }}
                >
                  <Text style={[styles.optionText, item.value === selectedValue && styles.optionTextSelected]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  trigger: {
    height: 48,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  triggerText: { fontSize: 16, color: colors.text },
  placeholder: { color: colors.textSecondary },
  arrow: { fontSize: 10, color: colors.textSecondary },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: spacing.lg },
  modal: { backgroundColor: colors.surface, borderRadius: borderRadius.lg, padding: spacing.md, maxHeight: 400 },
  modalTitle: { fontSize: 18, fontWeight: '600', color: colors.text, marginBottom: spacing.md, textAlign: 'center' },
  option: { paddingVertical: spacing.md, paddingHorizontal: spacing.md, borderRadius: borderRadius.sm },
  optionSelected: { backgroundColor: colors.accent + '20' },
  optionText: { fontSize: 16, color: colors.text },
  optionTextSelected: { color: colors.accent, fontWeight: '600' },
});
