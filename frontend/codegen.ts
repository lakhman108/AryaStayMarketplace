import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
    overwrite: true,
    schema: process.env.NEXT_PUBLIC_GRAPHQL_URL || 'http://localhost:4000/graphql',
    documents: ['src/**/*.{ts,tsx,graphql}'],
    generates: {
        'src/lib/graphql/generated/graphql.ts': {
            plugins: [
                'typescript',
                'typescript-operations',
                'typed-document-node',
            ],
            config: {
                skipTypename: false,
                withHooks: false,
                withHOC: false,
                withComponent: false,
                avoidOptionals: false,
                maybeValue: 'T | null',
                scalars: {
                    DateTime: 'string',
                    JSON: 'Record<string, unknown>',
                    Upload: 'File',
                },
            },
        },
    },
    ignoreNoDocuments: true,
};

export default config;
