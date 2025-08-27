import React, { useEffect, useState } from "react";
import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { Image, Text, TouchableOpacity, View } from "react-native";

const GoogleSigninScreen = () => {
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        "447322025468-fcdnb8r8fuj0jjhjqsii95p67cmkd8lv.apps.googleusercontent.com",
    });
  }, []);

  const signIN = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const usrInfo = await GoogleSignin.signIn();

      console.log("User info returned from Google:", usrInfo);

      const actualUserData = usrInfo?.data ?? usrInfo; // Fallback just in case

      if (!actualUserData || !actualUserData.user) {
        console.warn("User info is missing or malformed:", actualUserData);
        return;
      }

      setUserInfo(actualUserData);
    } catch (errr) {
      console.log("Sign-in error:", errr);
      if (errr.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log("User cancelled the login flow");
      } else if (errr.code === statusCodes.IN_PROGRESS) {
        console.log("Sign-in is already in progress");
      } else if (errr.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        console.log("Google Play Services not available or outdated");
      } else {
        console.log("Some other error happened", errr);
      }
    }
  };

  const signOut = async () => {
    try {
      await GoogleSignin.signOut();
      setUserInfo(null);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      {userInfo?.user && (
        <>
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            {userInfo.user.name}
          </Text>
          <Text style={{ fontSize: 16, marginBottom: 10 }}>
            {userInfo.user.email}
          </Text>
          <Image
            source={{ uri: userInfo.user.photo }}
            style={{
              width: 100,
              height: 100,
              borderRadius: 50,
              marginBottom: 20,
            }}
          />
        </>
      )}

      {userInfo == null ? (
        <TouchableOpacity
          style={{
            padding: 15,
            borderWidth: 2,
            borderColor: "#4285F4",
            borderRadius: 10,
            backgroundColor: "#fff",
          }}
          onPress={signIN}
        >
          <Text style={{ fontSize: 20, color: "#4285F4" }}>
            Sign-IN with Google
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={{
            padding: 15,
            borderWidth: 2,
            borderColor: "red",
            borderRadius: 10,
            backgroundColor: "#fff",
          }}
          onPress={signOut}
        >
          <Text style={{ fontSize: 20, color: "red" }}>Sign-Out</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default GoogleSigninScreen;
