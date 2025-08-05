import "@testing-library/jest-dom";
import { TextEncoder, TextDecoder } from "util";
import fetchMock from "jest-fetch-mock";

fetchMock.enableMocks();

// Mock window.scrollTo
Object.defineProperty(window, "scrollTo", { value: () => {}, writable: true });

// Polyfill TextEncoder and TextDecoder
global.TextEncoder = TextEncoder;
Object.defineProperty(global, "TextDecoder", {
  value: TextDecoder,
  writable: true,
});
