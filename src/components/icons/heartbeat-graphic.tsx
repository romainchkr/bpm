import Svg, { Path } from "react-native-svg";

import { Colors } from "@/constants/theme";

interface GraphicProps {
  color?: string;
}

/**
 * Tracé "heartbeat" décoratif (fond de la carte sports).
 * Remplit son conteneur ; le path déborde volontairement du viewBox (clip aux bords).
 */
export function HeartbeatGraphic({ color = Colors.pulse }: GraphicProps) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 380 156" fill="none">
      <Path
        d="M462 83.0087H343.897C326.76 83.0087 321.72 55.477 315.671 55.477C309.623 55.477 294.502 110.54 282.405 110.54C270.309 110.54 254.166 -28 244.085 -28C234.005 -28 220.097 163.5 208 163.5C195.903 163.5 155.847 94.4504 147 91C138.153 87.5496 14.6064 91 2.5 91"
        stroke={color}
        strokeOpacity="0.6"
        strokeWidth="32"
        strokeLinecap="round"
      />
    </Svg>
  );
}
