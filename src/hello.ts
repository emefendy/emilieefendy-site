import { REPO } from './content';

/** For anyone who opens the console. */
export function sayHello() {
  console.log(
    '%cHey! Glad you’re here :)',
    'font: 600 18px/1.4 "Azeret Mono", ui-monospace, monospace; color: #b7410e; padding: 6px 0;',
  );
  console.log(
    `%cThanks for poking around. The site is React and TypeScript, and the source maps are on so you can read it in the Sources tab. The repo is ${REPO}.`,
    'font: 13px/1.6 "Libre Baskerville", Georgia, serif; color: #4b5563;',
  );
}
