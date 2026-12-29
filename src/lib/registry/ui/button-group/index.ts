import Separator from './button-group-separator.svelte';
import Text from './button-group-text.svelte';
import Root, {
  buttonGroupVariants,
  type ButtonGroupOrientation,
  type ButtonGroupVariant,
} from './button-group.svelte';

export { pressWidth } from './press-width.js';

export {
  Root,
  Text,
  Separator,
  buttonGroupVariants,
  type ButtonGroupOrientation,
  type ButtonGroupVariant,
  //
  Root as ButtonGroup,
  Text as ButtonGroupText,
  Separator as ButtonGroupSeparator,
};
