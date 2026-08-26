export const APP_CONSTANTS = {
    PAGINATION: {
        DEFAULT_LIMIT: 20,
        MAX_LIMIT: 100,
    },
    FILE_UPLOAD: {
        MAX_SIZE_MB: 7,
        MAX_SIZE_BYTES: 7 * 1024 * 1024,
        ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'],
        ALLOWED_DOC_TYPES: ['application/pdf', 'image/jpeg', 'image/png'],
    },
    VALIDATION: {
        MIN_YEAR_OF_ENTRY: 1900,
        MAX_NAME_LENGTH: 100,
        MAX_BIO_LENGTH: 2000,
        MATRIC_NUMBER_PATTERN: /^[A-Z0-9-/]+$/,
    }
};
