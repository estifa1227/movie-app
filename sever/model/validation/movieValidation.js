export const movieAddValidation = {
  title: {
    notEmpty: {
      errorMessage: "Title cannot be empty",
    },
    isLength: {
      options: {
        min: 2,
        max: 100,
      },
      errorMessage: "Title length should be between 2 and 100 characters",
    },
  },

  director: {
    notEmpty: {
      errorMessage: "Director cannot be empty",
    },
  },

  genre: {
    notEmpty: {
      errorMessage: "Genre cannot be empty",
    },
  },

  year: {
    notEmpty: {
      errorMessage: "Year cannot be empty",
    },
    isInt: {
      errorMessage: "Year must be a valid number",
    },
  },
};