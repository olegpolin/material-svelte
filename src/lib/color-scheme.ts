import {
  argbFromHex,
  Hct,
  hexFromArgb,
  SchemeExpressive,
  SchemeFidelity,
  SchemeNeutral,
  SchemeTonalSpot,
  SchemeVibrant,
  type DynamicScheme,
} from '@material/material-color-utilities';

const variants = {
  'Tonal spot': SchemeTonalSpot,
  Neutral: SchemeNeutral,
  Vibrant: SchemeVibrant,
  Expressive: SchemeExpressive,
  Fidelity: SchemeFidelity,
};

export type SchemeVariant = keyof typeof variants;

const accents = ['primary', 'secondary', 'tertiary'].flatMap((color) => [
  color,
  `on-${color}`,
  `${color}-container`,
  `on-${color}-container`,
  `${color}-fixed`,
  `${color}-fixed-dim`,
  `on-${color}-fixed`,
  `on-${color}-fixed-variant`,
]);

const roles = [
  ...accents,
  'inverse-primary',
  'error',
  'on-error',
  'error-container',
  'on-error-container',
  'surface',
  'surface-dim',
  'surface-bright',
  'surface-container-lowest',
  'surface-container-low',
  'surface-container',
  'surface-container-high',
  'surface-container-highest',
  'on-surface',
  'on-surface-variant',
  'outline',
  'outline-variant',
  'inverse-surface',
  'inverse-on-surface',
  'scrim',
];

function declarations(scheme: DynamicScheme) {
  return roles
    .map((role) => {
      const key = role.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
      return `\t--${role}: ${hexFromArgb(scheme[key as 'primary'])};`;
    })
    .join('\n');
}

/** Returns the CSS variables of a color scheme for light and dark mode. */
export function createColorScheme(color: string, variant: SchemeVariant, contrast: number) {
  const source = Hct.fromInt(argbFromHex(color));
  const Scheme = variants[variant];
  const light = declarations(new Scheme(source, false, contrast));
  const dark = declarations(new Scheme(source, true, contrast));
  return `:root {\n${light}\n}\n\n.dark {\n${dark}\n}\n`;
}
