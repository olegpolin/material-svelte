import Leading from './split-button-leading.svelte';
import Trailing from './split-button-trailing.svelte';
import Root, {
  splitButtonVariants,
  type SplitButtonSize,
  type SplitButtonVariant,
} from './split-button.svelte';

export {
  Root,
  Leading,
  Trailing,
  splitButtonVariants,
  type SplitButtonSize,
  type SplitButtonVariant,
  //
  Root as SplitButton,
  Leading as SplitButtonLeading,
  Trailing as SplitButtonTrailing,
};
