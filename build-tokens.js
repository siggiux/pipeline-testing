import StyleDictionary from 'style-dictionary';

// Tokens Studio writes each "set" as a top-level key, alongside its own
// bookkeeping ($themes, $metadata). This preprocessor merges the sets into a
// single token tree and drops the bookkeeping, leaving clean DTCG tokens for
// Style Dictionary to read.
StyleDictionary.registerPreprocessor({
  name: 'tokens-studio-flatten',
  preprocessor: (dictionary) => {
    const { $themes, $metadata, ...sets } = dictionary;
    const order = $metadata?.tokenSetOrder ?? Object.keys(sets);

    const deepMerge = (target, source) => {
      for (const [k, v] of Object.entries(source)) {
        // Recurse into groups; a node with $value is a leaf token.
        if (v && typeof v === 'object' && !Array.isArray(v) && !('$value' in v)) {
          target[k] = deepMerge(target[k] ?? {}, v);
        } else {
          target[k] = v;
        }
      }
      return target;
    };

    const merged = {};
    for (const name of order) {
      if (sets[name]) deepMerge(merged, sets[name]);
    }
    return merged;
  },
});

const sd = new StyleDictionary({
  source: ['tokens/tokens.json'],
  usesDtcg: true,
  preprocessors: ['tokens-studio-flatten'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'src/styles/',
      files: [{ destination: 'tokens.css', format: 'css/variables' }],
    },
  },
});

await sd.buildAllPlatforms();
