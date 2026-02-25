const generateResponse = (success, message, data = null) => {
  return {
    success,
    message,
    data
  };
};

const generateErrorResponse = (message) => {
  return {
    success: false,
    message,
    data: null
  };
};

module.exports = {
  generateResponse,
  generateErrorResponse
};
