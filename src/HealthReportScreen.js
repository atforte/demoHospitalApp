import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { SafeAreaView } from "react-native-safe-area-context";

const HealthReportScreen = () => {
  const screenWidth = Dimensions.get('window').width;

  // Heart rate data for the chart, mimicking ECG pattern
  const heartRateData = {
    labels: ['', '', '', '', '', ''],
    datasets: [
      {
        data: [0, 0.5, -0.4, 1, -0.2, 0],
        color: (opacity = 1) => `rgba(20, 104, 166, 1)`, // teal ECG line
        strokeWidth: 2,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#a7f3d0', // match parent teal bg
    backgroundGradientFrom: '#a7f3d0',
    backgroundGradientTo: '#a7f3d0',
    decimalPlaces: 2,
    color: () => `rgba(20, 104, 166, 1)`,
    labelColor: () => `rgba(0,0,0,0)`,
    propsForDots: {
      r: '0',
      strokeWidth: '0',
      stroke: '#a7f3d0',
    },
    propsForBackgroundLines: {
      strokeWidth: 0,
    },
    withInnerLines: false,
    withOuterLines: false,
    withShadow: false,
    withDots: false,
    withVerticalLabels: false,
    withHorizontalLabels: false,
  };

  const HeartRateChart = () => (
    <View style={[styles.chartContainer, { backgroundColor: '#a7f3d0' }]}>
      <LineChart
        data={heartRateData}
        width={120}
        height={60}
        chartConfig={chartConfig}
        bezier={false}
        style={styles.chart}
        withShadow={false}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Report</Text>
        <TouchableOpacity style={styles.menuButton}>
          <Icon name="ellipsis-horizontal" size={24} color="#666666" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Heart Rate Card */}
        <View style={[styles.card, styles.heartRateCard]}>
          <View style={styles.cardContent}>
            <View style={styles.leftContent}>
              <Text style={styles.cardLabel}>Heart Rate</Text>
              <View style={styles.valueContainer}>
                <Text style={styles.mainValue}>96</Text>
                <Text style={styles.unit}>bpm</Text>
              </View>
            </View>
            <HeartRateChart />
          </View>
        </View>

        {/* Blood Group and Weight Row */}
        <View style={styles.row}>
          {/* Blood Group Card */}
          <View style={[styles.smallCard, styles.bloodGroupCard]}>
            <View style={styles.smallCardHeader}>
              <MaterialIcon name="water-drop" size={24} color="#dc2626" />
              <TouchableOpacity>
                <Icon name="ellipsis-horizontal" size={16} color="#666666" />
              </TouchableOpacity>
            </View>
            <Text style={styles.smallCardLabel}>Blood Group</Text>
            <Text style={styles.smallCardValue}>A+</Text>
          </View>

          {/* Weight Card */}
          <View style={[styles.smallCard, styles.weightCard]}>
            <View style={styles.smallCardHeader}>
              <FontAwesome5 name="weight" size={20} color="#16a34a" />
              <TouchableOpacity>
                <Icon name="ellipsis-horizontal" size={16} color="#666666" />
              </TouchableOpacity>
            </View>
            <Text style={styles.smallCardLabel}>Weight</Text>
            <View style={styles.weightValueContainer}>
              <Text style={styles.smallCardValue}>80</Text>
              <Text style={styles.weightUnit}>kg</Text>
            </View>
          </View>
        </View>

        {/* Latest Report Section */}
        <View style={styles.reportsSection}>
          <Text style={styles.sectionTitle}>Latest Report</Text>
          
          {/* General Health Report */}
          <TouchableOpacity style={styles.reportItem}>
            <View style={styles.reportContent}>
              <View style={[styles.reportIcon, styles.generalHealthIcon]}>
                <Icon name="document-text-outline" size={24} color="#2563eb" />
              </View>
              <View style={styles.reportInfo}>
                <Text style={styles.reportTitle}>General Health</Text>
                <Text style={styles.reportSubtitle}>8 files</Text>
              </View>
            </View>
            <TouchableOpacity>
              <Icon name="ellipsis-horizontal" size={20} color="#9ca3af" />
            </TouchableOpacity>
          </TouchableOpacity>

          {/* Diabetes Report */}
          <TouchableOpacity style={styles.reportItem}>
            <View style={styles.reportContent}>
              <View style={[styles.reportIcon, styles.diabetesIcon]}>
                <MaterialIcon name="favorite-outline" size={24} color="#7c3aed" />
              </View>
              <View style={styles.reportInfo}>
                <Text style={styles.reportTitle}>Diabetes</Text>
                <Text style={styles.reportSubtitle}>4 files</Text>
              </View>
            </View>
            <TouchableOpacity>
              <Icon name="ellipsis-horizontal" size={20} color="#9ca3af" />
            </TouchableOpacity>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
  },
  menuButton: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  card: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
  },
  heartRateCard: {
    backgroundColor: '#a7f3d0',
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftContent: {
    flex: 1,
  },
  cardLabel: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 8,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  mainValue: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#000000',
  },
  unit: {
    fontSize: 18,
    color: '#6b7280',
    marginLeft: 8,
  },
  chartContainer: {
    width: 120,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#a7f3d0',
    borderRadius: 12,
  },
  chart: {
    borderRadius: 0,
    paddingRight: 0,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  smallCard: {
    flex: 1,
    borderRadius: 20,
    padding: 20,
  },
  bloodGroupCard: {
    backgroundColor: '#fecaca',
  },
  weightCard: {
    backgroundColor: '#bbf7d0',
  },
  smallCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  smallCardLabel: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
  },
  smallCardValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
  },
  weightValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  weightUnit: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 4,
  },
  reportsSection: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
  },
  reportItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  reportContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  reportIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  generalHealthIcon: {
    backgroundColor: '#dbeafe',
  },
  diabetesIcon: {
    backgroundColor: '#e9d5ff',
  },
  reportInfo: {
    flex: 1,
  },
  reportTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 2,
  },
  reportSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
});

export default HealthReportScreen;
