import { TextEncoder } from 'util';

export function createMockReadableStream(data) {
    const encoder = new TextEncoder();
    const encodedData = encoder.encode(data);

    return {
        getReader: () => ({
            read: jest
                .fn()
                .mockResolvedValueOnce({ value: encodedData, done: false })
                .mockResolvedValueOnce({ done: true }),
        }),
    };
}