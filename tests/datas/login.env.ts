export const LOGIN_ENV = {
  valid: {
    username: process.env.VALID_USERNAME!,
    password: process.env.VALID_PASSWORD!,
  },

  locked: {
    username: process.env.LOCKED_USERNAME!,
    password: process.env.LOCKED_PASSWORD!,
  },

  wrongPassword: {
    username: process.env.WRONG_USERNAME!,
    password: process.env.WRONG_PASSWORD!,
  },
};
