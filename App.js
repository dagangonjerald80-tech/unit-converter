import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Modal } from 'react-native';

const conversionData = {
  Length: {
    units: ['Meter', 'Kilometer', 'Centimeter', 'Millimeter', 'Mile', 'Yard', 'Foot', 'Inch'],
    toBase: {
      Meter: 1,
      Kilometer: 1000,
      Centimeter: 0.01,
      Millimeter: 0.001,
      Mile: 1609.34,
      Yard: 0.9144,
      Foot: 0.3048,
      Inch: 0.0254
    }
  },
  Weight: {
    units: ['Kilogram', 'Gram', 'Milligram', 'Pound', 'Ounce', 'Ton'],
    toBase: {
      Kilogram: 1,
      Gram: 0.001,
      Milligram: 0.000001,
      Pound: 0.453592,
      Ounce: 0.0283495,
      Ton: 1000
    }
  },
  Temperature: {
    units: ['Celsius', 'Fahrenheit', 'Kelvin'],
    convert: (value, from, to) => {
      let celsius;
      if (from === 'Celsius') celsius = value;
      else if (from === 'Fahrenheit') celsius = (value - 32) * 5/9;
      else celsius = value - 273.15;
     
      if (to === 'Celsius') return celsius;
      if (to === 'Fahrenheit') return celsius * 9/5 + 32;
      return celsius + 273.15;
    }
  }
};

export default function UnitConverter() {
  const [screen, setScreen] = useState('welcome'); // welcome, main, settings
  const [category, setCategory] = useState('Length');
  const [fromUnit, setFromUnit] = useState('Meter');
  const [toUnit, setToUnit] = useState('Kilometer');
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState('0');
  const [theme, setTheme] = useState('light'); // light, dark
  const [showUnitModal, setShowUnitModal] = useState(null); // 'from', 'to', null

  const convert = (value, from, to, cat) => {
    if (!value || isNaN(value)) {
      return '0';
    }

    const num = parseFloat(value);
    let converted;

    if (cat === 'Temperature') {
      converted = conversionData[cat].convert(num, from, to);
    } else {
      const toBase = conversionData[cat].toBase;
      const baseValue = num * toBase[from];
      converted = baseValue / toBase[to];
    }

    return converted.toString();
  };

  const handleInputChange = (text) => {
    setInputValue(text);
    if (text && !isNaN(text)) {
      const res = convert(text, fromUnit, toUnit, category);
      setResult(res);
    } else {
      setResult('0');
    }
  };

  const handleConvert = () => {
    if (inputValue && !isNaN(inputValue)) {
      const res = convert(inputValue, fromUnit, toUnit, category);
      setResult(res);
    }
  };

  const selectUnit = (unit) => {
    if (showUnitModal === 'from') {
      setFromUnit(unit);
      if (inputValue) {
        const res = convert(inputValue, unit, toUnit, category);
        setResult(res);
      }
    } else {
      setToUnit(unit);
      if (inputValue) {
        const res = convert(inputValue, fromUnit, unit, category);
        setResult(res);
      }
    }
    setShowUnitModal(null);
  };

  const isDark = theme === 'dark';

  // Welcome Screen
  if (screen === 'welcome') {
    return (
      <View style={[styles.container, isDark && styles.containerDark]}>
        <View style={styles.welcomeContent}>
          <Text style={[styles.welcomeTitle, isDark && styles.textDark]}>WELCOME TO</Text>
          <Text style={[styles.welcomeTitle, isDark && styles.textDark]}>UNIT CONVERTER</Text>
         
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <View style={styles.logoInner} />
            </View>
          </View>

          <Text style={[styles.welcomeSubtitle, isDark && styles.textDark]}>
            Easily convert units{'\n'}anytime, anywhere!
          </Text>

          <TouchableOpacity
            style={styles.startButton}
            onPress={() => setScreen('main')}
          >
            <Text style={styles.startButtonText}>START CONVERTING</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navButton}>
            <Text style={styles.navIcon}>☺</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton}>
            <Text style={styles.navIcon}>⊙</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton}>
            <Text style={styles.navIcon}>☻</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Settings Screen
  if (screen === 'settings') {
    return (
      <View style={[styles.container, isDark && styles.containerDark]}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, isDark && styles.textDark]}>Settings</Text>
        </View>

        <View style={styles.settingsContent}>
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, isDark && styles.textDark]}>Theme</Text>
            <View style={styles.themeToggle}>
              <TouchableOpacity
                style={[styles.themeButton, theme === 'dark' && styles.themeButtonActive]}
                onPress={() => setTheme('dark')}
              >
                <Text style={[styles.themeButtonText, theme === 'dark' && styles.themeButtonTextActive]}>
                  Dark
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.themeButton, theme === 'light' && styles.themeButtonActive]}
                onPress={() => setTheme('light')}
              >
                <Text style={[styles.themeButtonText, theme === 'light' && styles.themeButtonTextActive]}>
                  Light
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, isDark && styles.textDark]}>Language</Text>
            <TouchableOpacity style={[styles.dropdown, isDark && styles.dropdownDark]}>
              <Text style={[styles.dropdownText, isDark && styles.textDark]}>English</Text>
              <Text style={styles.dropdownIcon}>∨</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navButton} onPress={() => setScreen('main')}>
            <Text style={styles.navIcon}>☺</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton}>
            <Text style={styles.navIcon}>⊙</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navButton}>
            <Text style={styles.navIcon}>☻</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Main Converter Screen
  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, isDark && styles.textDark]}>Unit Converter</Text>
        <TouchableOpacity
          style={styles.settingsIcon}
          onPress={() => setScreen('settings')}
        >
          <Text style={[styles.settingsIconText, isDark && styles.textDark]}>⚙</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.categoryTabs}>
        {Object.keys(conversionData).map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryTab,
              category === cat && styles.categoryTabActive,
              isDark && styles.categoryTabDark,
              category === cat && isDark && styles.categoryTabActiveDark
            ]}
            onPress={() => {
              setCategory(cat);
              setFromUnit(conversionData[cat].units[0]);
              setToUnit(conversionData[cat].units[1]);
              setInputValue('');
              setResult('0');
            }}
          >
            <Text style={[
              styles.categoryTabText,
              category === cat && styles.categoryTabTextActive,
              isDark && styles.textDark
            ]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.converterContent}>
        <View style={styles.inputGroup}>
          <Text style={[styles.inputLabel, isDark && styles.textDark]}>Enter Value</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={[styles.input, isDark && styles.inputDark]}
              value={inputValue}
              onChangeText={handleInputChange}
              keyboardType="decimal-pad"
              placeholder="0"
              placeholderTextColor={isDark ? '#666' : '#999'}
            />
            <TouchableOpacity
              style={[styles.unitButton, isDark && styles.unitButtonDark]}
              onPress={() => setShowUnitModal('from')}
            >
              <Text style={[styles.unitButtonText, isDark && styles.textDark]}>{fromUnit}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.resultContainer}>
          <Text style={[styles.resultValue, isDark && styles.textDark]}>{result}</Text>
          <TouchableOpacity
            style={[styles.unitButton, isDark && styles.unitButtonDark]}
            onPress={() => setShowUnitModal('to')}
          >
            <Text style={[styles.unitButtonText, isDark && styles.textDark]}>{toUnit}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.convertButton, isDark && styles.convertButtonDark]}
          onPress={handleConvert}
        >
          <Text style={styles.convertButtonText}>Convert</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navIcon}>☺</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navIcon}>⊙</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navIcon}>☻</Text>
        </TouchableOpacity>
      </View>

      {/* Unit Selection Modal */}
      <Modal
        visible={showUnitModal !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowUnitModal(null)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowUnitModal(null)}
        >
          <View style={[styles.modalContent, isDark && styles.modalContentDark]}>
            <Text style={[styles.modalTitle, isDark && styles.textDark]}>Select Unit</Text>
            <ScrollView style={styles.unitList}>
              {conversionData[category].units.map((unit) => (
                <TouchableOpacity
                  key={unit}
                  style={styles.unitItem}
                  onPress={() => selectUnit(unit)}
                >
                  <Text style={[styles.unitItemText, isDark && styles.textDark]}>{unit}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  containerDark: {
    backgroundColor: '#1A1A1A',
  },
  textDark: {
    color: '#FFFFFF',
  },

  // Welcome Screen
  welcomeContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    letterSpacing: 1,
  },
  logoContainer: {
    marginVertical: 40,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 8,
    borderColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoInner: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 6,
    borderColor: '#000',
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 20,
  },
  startButton: {
    backgroundColor: '#E8E8E8',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  startButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
    letterSpacing: 0.5,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    paddingBottom: 20,
    position: 'relative',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  settingsIcon: {
    position: 'absolute',
    right: 20,
    top: 60,
  },
  settingsIconText: {
    fontSize: 24,
    color: '#000',
  },

  // Category Tabs
  categoryTabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 30,
    gap: 10,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  categoryTabActive: {
    backgroundColor: '#4A4A4A',
  },
  categoryTabDark: {
    backgroundColor: '#2A2A2A',
  },
  categoryTabActiveDark: {
    backgroundColor: '#4A4A4A',
  },
  categoryTabText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  categoryTabTextActive: {
    color: '#FFF',
  },

  // Converter Content
  converterContent: {
    flex: 1,
    paddingHorizontal: 30,
  },
  inputGroup: {
    marginBottom: 30,
  },
  inputLabel: {
    fontSize: 13,
    color: '#666',
    marginBottom: 10,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#FFF',
    color: '#000',
  },
  inputDark: {
    backgroundColor: '#2A2A2A',
    borderColor: '#3A3A3A',
    color: '#FFF',
  },
  unitButton: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    justifyContent: 'center',
    backgroundColor: '#FFF',
  },
  unitButtonDark: {
    backgroundColor: '#2A2A2A',
    borderColor: '#3A3A3A',
  },
  unitButtonText: {
    fontSize: 14,
    color: '#000',
  },

  // Result
  resultContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  resultValue: {
    fontSize: 48,
    fontWeight: '300',
    color: '#000',
    marginBottom: 15,
  },

  // Convert Button
  convertButton: {
    backgroundColor: '#4A4A4A',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  convertButtonDark: {
    backgroundColor: '#3A3A3A',
  },
  convertButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },

  // Settings Screen
  settingsContent: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 20,
  },
  settingRow: {
    marginBottom: 30,
  },
  settingLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  themeToggle: {
    flexDirection: 'row',
    gap: 10,
  },
  themeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  themeButtonActive: {
    backgroundColor: '#000',
    borderColor: '#000',
  },
  themeButtonText: {
    fontSize: 14,
    color: '#666',
  },
  themeButtonTextActive: {
    color: '#FFF',
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#FFF',
  },
  dropdownDark: {
    backgroundColor: '#2A2A2A',
    borderColor: '#3A3A3A',
  },
  dropdownText: {
    fontSize: 14,
    color: '#000',
  },
  dropdownIcon: {
    fontSize: 12,
    color: '#666',
  },

  // Bottom Navigation
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  navButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 20,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    width: '80%',
    maxHeight: '70%',
  },
  modalContentDark: {
    backgroundColor: '#2A2A2A',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 15,
    textAlign: 'center',
  },
  unitList: {
    maxHeight: 300,
  },
  unitItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  unitItemText: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
  },
});