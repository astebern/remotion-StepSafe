import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';

const next = [
  ['400', 'AtkinsonHyperlegibleNext_400Regular.ttf'],
  ['500', 'AtkinsonHyperlegibleNext_500Medium.ttf'],
  ['600', 'AtkinsonHyperlegibleNext_600SemiBold.ttf'],
  ['700', 'AtkinsonHyperlegibleNext_700Bold.ttf'],
  ['800', 'AtkinsonHyperlegibleNext_800ExtraBold.ttf'],
] as const;

const mono = [
  ['400', 'AtkinsonHyperlegibleMono_400Regular.ttf'],
  ['700', 'AtkinsonHyperlegibleMono_700Bold.ttf'],
] as const;

export const fontsLoaded = Promise.all([
  ...next.map(([weight, file]) =>
    loadFont({ family: 'Atkinson Next', url: staticFile(`fonts/${file}`), weight }),
  ),
  ...mono.map(([weight, file]) =>
    loadFont({ family: 'Atkinson Mono', url: staticFile(`fonts/${file}`), weight }),
  ),
]);
