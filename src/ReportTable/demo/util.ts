export const delay = (time: number) => new Promise((resolve) => {
  setTimeout(() => {
    resolve(undefined);
  }, time);
})