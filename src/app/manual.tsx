import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MenuButton } from '@/components/menubutton';

const SECTIONS = [
  {
    title: 'Goal',
    items: [
      'Fill the 9×9 grid so that every row, every column and every 3×3 box contains the numbers 1 to 9, with no repeats.',
    ],
  },
  {
    title: 'Rules',
    items: [
      'Each row must contain the numbers 1–9 only once.',
      'Each column must contain the numbers 1–9 only once.',
      'Each 3×3 box (separated by the thick lines) must contain the numbers 1–9 only once.',
      'Bold black numbers are given and cannot be changed.',
    ],
  },
  {
    title: 'How to Play',
    items: [
      'Tap an empty cell to select it. Its row, column and box are highlighted.',
      'Tap a number on the keypad to fill the selected cell.',
      'Tap "Erase" to clear a cell you filled in.',
      'Wrong numbers are shown in red. Fix them to complete the puzzle.',
    ],
  },
  {
    title: 'Menu Options',
    items: [
      'Pause: stops the timer and hides the board.',
      'New Game: generates a brand new puzzle.',
      'Main Menu: leaves the current game.',
    ],
  },
  {
    title: 'Tips',
    items: [
      'Start with rows, columns or boxes that already have many numbers.',
      'Look for cells where only one number fits.',
      'Take your time. The timer is just for fun!',
    ],
  },
];

export default function ManualScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>How to Play</Text>

        {SECTIONS.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map((item) => (
              <Text key={item} style={styles.item}>
                {section.items.length > 1 ? '•  ' : ''}
                {item}
              </Text>
            ))}
          </View>
        ))}

        <View style={styles.buttons}>
          <MenuButton label="Start Game" onPress={() => router.replace('/game')} />
          <MenuButton label="Back" variant="secondary" onPress={() => router.back()} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { width: '100%', maxWidth: 500, alignSelf: 'center', padding: 24, gap: 20 },
  title: { fontSize: 32, fontWeight: '800', textAlign: 'center' },
  section: { gap: 6 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#1d4ed8' },
  item: { fontSize: 16, lineHeight: 23 },
  buttons: { alignItems: 'center', gap: 12, marginTop: 8 },
});