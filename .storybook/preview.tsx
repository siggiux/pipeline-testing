import type { Preview } from '@storybook/react-vite';
// Load Tailwind + the generated design token CSS so stories render with the
// same `--color-brand` the app uses.
import '../src/index.css';

const preview: Preview = {};

export default preview;
