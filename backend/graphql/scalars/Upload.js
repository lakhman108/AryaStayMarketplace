const { GraphQLScalarType } = require('graphql');

/**
 * Custom Upload Scalar for GraphQL Yoga
 * Handles file uploads in multipart requests
 */
const GraphQLUpload = new GraphQLScalarType({
  name: 'Upload',
  description: 'The `Upload` scalar type represents a file upload.',
  
  parseValue(value) {
    // Value from the client (already processed by GraphQL Yoga)
    return value;
  },
  
  parseLiteral() {
    throw new Error('Upload scalar can only be used as an input type');
  },
  
  serialize() {
    throw new Error('Upload scalar cannot be serialized');
  }
});

module.exports = GraphQLUpload;
