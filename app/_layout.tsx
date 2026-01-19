import { Stack } from "expo-router";
 import {useFonts} from 'expo-font';
import { ActivityIndicator } from "react-native";

export default function RootLayout() {
 
 const [fontLoaded] =useFonts({
     'appFont':require ('./../assets/fonts/GoogleSans-Regular.ttf'),
     'appFontBold':require ('./../assets/fonts/GoogleSans_17pt-Bold.ttf')

})
if(!fontLoaded){
  <ActivityIndicator/>  
}


  return <Stack />;
}
