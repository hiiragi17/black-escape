/** 画面の本文は段落の間の空き行を詰めて出すので、story の文と比べるときに合わせる */
export const shown = (text: string) => text.replace(/\n{2,}/g, '\n');
