import { StyleSheet } from "react-native";

export const styles = StyleSheet.create(
  {
    container: {
      backgroundColor: "#323233",
      height: 48,
      width: '100%',
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
    },
    containerOutline: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: '#323233',
    },
    title: {
      color: "#FFFFFF",
      fontSize: 14,
      fontWeight: 600,
    },
    titleOutline: {
      color: '#323233',
    },
  }
)