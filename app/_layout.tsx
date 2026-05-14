import { Stack } from "expo-router";

export default function Rootlayout()
{ return(

  <Stack>
    <Stack.Screen name="index" options={{title:  "MyLogin"}} />
    <Stack.Screen name="register" options={{title: "Register"}} />
    <Stack.Screen name="home" options={{title: "Home"}} />
  </Stack>
)
};