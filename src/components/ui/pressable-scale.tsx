import * as Haptics from "expo-haptics";
import {
  Pressable,
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { Motion } from "@/constants/theme";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface PressableScaleProps extends Omit<PressableProps, "style"> {
  /** Échelle cible au press (1 = pas de scale). */
  scaleTo?: number;
  haptics?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * Wrapper générique pour tout élément cliquable : un scale court au press
 * (timing, pas de spring → pas de rebond) + retour haptique léger.
 * Base commune des boutons et autres zones pressables du design system.
 */
export function PressableScale({
  scaleTo = Motion.pressScale,
  haptics = true,
  onPress,
  onPressIn,
  onPressOut,
  style,
  children,
  ...props
}: PressableScaleProps) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));

  const handlePressIn = (e: GestureResponderEvent) => {
    scale.set(withTiming(scaleTo, Motion.pressTiming));
    onPressIn?.(e);
  };

  const handlePressOut = (e: GestureResponderEvent) => {
    scale.set(withTiming(1, Motion.pressTiming));
    onPressOut?.(e);
  };

  const handlePress = (e: GestureResponderEvent) => {
    if (haptics) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.(e);
  };

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={[animatedStyle, style]}
      {...props}
    >
      {children}
    </AnimatedPressable>
  );
}
