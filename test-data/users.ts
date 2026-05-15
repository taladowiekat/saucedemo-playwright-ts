export const users = {
  standard: {
    username: process.env.STANDARD_USER || 'standard_user',
    password: process.env.PASSWORD || 'secret_sauce'
  },
  lockedOut: {
    username: process.env.LOCKED_OUT_USER || 'locked_out_user',
    password: process.env.PASSWORD || 'secret_sauce'
  },
  invalid: {
    username: 'wrong_user',
    password: 'wrong_password'
  }
};

export const checkoutUser = {
  firstName: process.env.FIRST_NAME || 'Tala',
  lastName: process.env.LAST_NAME || 'Dowiekat',
  postalCode: process.env.POSTAL_CODE || '00970'
};
