import Svg, { Path } from "react-native-svg";

import { Colors } from "@/constants/theme";

interface GraphicProps {
  color?: string;
}

/**
 * Tracé "swirl" / boucle décoratif (fond de la carte info/stats, placé à droite).
 * Le path déborde volontairement du viewBox (clip aux bords de carte).
 */
export function SwirlGraphic({ color = Colors.pulse }: GraphicProps) {
  return (
    <Svg width="58%" height="100%" viewBox="0 0 196 169" fill="none">
      <Path
        d="M47.3335 -28.2852C123.333 24.5625 109.869 95.9958 78.3335 76.5005C47.7676 57.6042 109.444 -23.8954 180.333 15.7144C244.808 58.1314 109.725 185.984 78.3335 190"
        stroke={color}
        strokeOpacity="0.6"
        strokeWidth="25"
        strokeMiterlimit="10"
        strokeLinecap="round"
      />
    </Svg>
  );
}
