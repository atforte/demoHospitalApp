import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome5";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hi,</Text>
            <Text style={styles.userName}>Vamsi Koduri</Text>
          </View>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
            }}
            style={styles.profilePic}
          />
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Icon name="search" size={18} color="#888" />
          <TextInput
            placeholder="Search doctors, topics..."
            placeholderTextColor="#888"
            style={styles.searchInput}
          />
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <View>
            <Text style={styles.bannerText}>Need an Appointment?</Text>
            <Text style={styles.bannerSubText}>Book instantly with top doctors</Text>
            <TouchableOpacity style={styles.bannerButton}>
              <Text style={styles.bannerButtonText}>Book Now</Text>
            </TouchableOpacity>
          </View>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
            }}
            style={styles.bannerImage}
          />
        </View>

        {/* Services */}
        <Text style={styles.sectionTitle}>Our Services</Text>
        <View style={styles.servicesRow}>
          <TouchableOpacity style={styles.serviceCard}>
            <Icon name="user-md" size={30} color="#4a90e2" />
            <Text style={styles.serviceText}>Doctors</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard}>
            <Icon name="flask" size={30} color="#50e3c2" />
            <Text style={styles.serviceText}>Labs</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard}>
            <Icon name="briefcase-medical" size={30} color="#f5a623" />
            <Text style={styles.serviceText}>Pharmacy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.serviceCard}>
            <Icon name="hospital" size={30} color="#d0021b" />
            <Text style={styles.serviceText}>Hospitals</Text>
          </TouchableOpacity>
        </View>

        {/* Upcoming Appointments */}
        <Text style={styles.appointmentsHeader}>Upcoming Appointments</Text>
        <View style={styles.appointmentsContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.appointmentsRow}
            scrollEnabled={true}
          >
            <TouchableOpacity style={[styles.appointmentCard, { backgroundColor: "#3fa9f5" }]}>
              <View style={styles.appointmentDate}>
                <Text style={styles.appointmentDateDay}>12</Text>
                <Text style={styles.appointmentDateWeekday}>Tue</Text>
              </View>
              <View style={styles.appointmentDetails}>
                <Text style={styles.appointmentTime}>09:30 AM</Text>
                <Text style={styles.appointmentDoctor}>Dr. Mim Akhter</Text>
                <Text style={styles.appointmentCondition}>Depression</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.appointmentCard, { backgroundColor: "#f7b84f" }]}>
              <View style={styles.appointmentDate}>
                <Text style={styles.appointmentDateDay}>13</Text>
                <Text style={styles.appointmentDateWeekday}>Wed</Text>
              </View>
              <View style={styles.appointmentDetails}>
                <Text style={styles.appointmentTime}>11:00 AM</Text>
                <Text style={styles.appointmentDoctor}>Dr. Jawdat</Text>
                <Text style={styles.appointmentCondition}>Migraine</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.appointmentCard, { backgroundColor: "#7ed957" }]}>
              <View style={styles.appointmentDate}>
                <Text style={styles.appointmentDateDay}>15</Text>
                <Text style={styles.appointmentDateWeekday}>Fri</Text>
              </View>
              <View style={styles.appointmentDetails}>
                <Text style={styles.appointmentTime}>03:00 PM</Text>
                <Text style={styles.appointmentDoctor}>Dr. Sarah Lee</Text>
                <Text style={styles.appointmentCondition}>Checkup</Text>
              </View>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: wp("5%"),
    backgroundColor: "#fff",
    paddingBottom: hp("3%"), // Add bottom padding
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    fontSize: wp("4.5%"),
    color: "#555",
  },
  userName: {
    fontSize: wp("5.5%"),
    fontWeight: "bold",
    color: "#222",
  },
  profilePic: {
    width: wp("12%"),
    height: wp("12%"),
    borderRadius: wp("6%"),
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    borderRadius: wp("5%"),
    paddingHorizontal: wp("4%"),
    marginVertical: hp("2%"),
    height: hp("6%"), // Add explicit height
  },
  searchInput: {
    marginLeft: wp("2%"),
    fontSize: wp("4%"),
    flex: 1,
    height: "100%", // Full height of container
  },
  banner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#eaf4ff",
    borderRadius: wp("5%"),
    padding: wp("5%"),
    marginBottom: hp("3%"),
  },
  bannerText: {
    fontSize: wp("5%"),
    fontWeight: "bold",
    color: "#222",
  },
  bannerSubText: {
    fontSize: wp("3.8%"),
    color: "#555",
    marginVertical: hp("0.5%"),
  },
  bannerButton: {
    backgroundColor: "#4a90e2",
    paddingVertical: hp("1%"),
    paddingHorizontal: wp("4%"),
    borderRadius: wp("5%"),
    marginTop: hp("1%"),
  },
  bannerButtonText: {
    color: "#fff",
    fontSize: wp("3.8%"),
    fontWeight: "bold",
  },
  bannerImage: {
    width: wp("20%"),
    height: wp("20%"),
    resizeMode: "contain",
  },
  sectionTitle: {
    fontSize: wp("5%"),
    fontWeight: "bold",
    marginBottom: hp("2%"),
    color: "#222",
  },
  servicesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: hp("3%"),
  },
  serviceCard: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f9f9f9",
    borderRadius: wp("5%"),
    paddingVertical: hp("2%"),
    width: wp("20%"),
    height: hp("12%"), // Add explicit height
  },
  serviceText: {
    marginTop: hp("1%"),
    fontSize: wp("3.5%"),
    color: "#333",
    textAlign: "center",
  },
  appointmentsHeader: {
    fontSize: wp("5%"),
    fontWeight: "bold",
    marginBottom: hp("2%"),
    color: "#222",
  },
  appointmentsContainer: {
    height: hp("18%"), // Fixed container height
    marginBottom: hp("2%"),
  },
  appointmentsRow: {
    paddingLeft: 0,
    paddingRight: wp("5%"),
  },
  appointmentCard: {
    width: wp("70%"),
    borderRadius: wp("5%"),
    paddingVertical: hp("2%"),
    paddingHorizontal: wp("4%"),
    flexDirection: "row",
    alignItems: "center",
    marginRight: wp("4%"), // Space between cards
    height: hp("15%"), // Fixed height
  },
  appointmentDate: {
    alignItems: "center",
    marginRight: wp("4%"),
    minWidth: wp("12%"), // Ensure consistent width
  },
  appointmentDateDay: {
    fontSize: wp("7%"),
    fontWeight: "bold",
    color: "#fff",
  },
  appointmentDateWeekday: {
    fontSize: wp("4%"),
    color: "#fff",
  },
  appointmentDetails: {
    flex: 1,
    justifyContent: "center",
  },
  appointmentTime: {
    fontSize: wp("4%"),
    fontWeight: "bold",
    color: "#fff",
  },
  appointmentDoctor: {
    fontSize: wp("4%"),
    color: "#fff",
    marginVertical: hp("0.5%"),
  },
  appointmentCondition: {
    fontSize: wp("3.5%"),
    color: "#fff",
  },
});