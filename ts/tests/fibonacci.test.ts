import { describe, it, expect } from "vitest";
import { fibonacci, fibonacciSequence } from "../src/fibonacci.js";

describe("fibonacci", () => {
  describe("정상 케이스", () => {
    it("fibonacci(2) === 1", () => {
      expect(fibonacci(2)).toBe(1);
    });

    it("fibonacci(5) === 5", () => {
      expect(fibonacci(5)).toBe(5);
    });

    it("fibonacci(10) === 55", () => {
      expect(fibonacci(10)).toBe(55);
    });

    it("fibonacci(20) === 6765", () => {
      expect(fibonacci(20)).toBe(6765);
    });
  });

  describe("경계값", () => {
    it("fibonacci(0) === 0", () => {
      expect(fibonacci(0)).toBe(0);
    });

    it("fibonacci(1) === 1", () => {
      expect(fibonacci(1)).toBe(1);
    });
  });

  describe("에러 케이스", () => {
    it("음수 입력 시 Error throw", () => {
      expect(() => fibonacci(-1)).toThrow(Error);
    });

    it("음수 입력 시 에러 메시지 확인", () => {
      expect(() => fibonacci(-5)).toThrow("n must be a non-negative integer");
    });
  });
});

describe("fibonacciSequence", () => {
  describe("정상 케이스", () => {
    it("fibonacciSequence(5) === [0, 1, 1, 2, 3, 5]", () => {
      expect(fibonacciSequence(5)).toEqual([0, 1, 1, 2, 3, 5]);
    });

    it("fibonacciSequence(7) === [0, 1, 1, 2, 3, 5, 8, 13]", () => {
      expect(fibonacciSequence(7)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });
  });

  describe("경계값", () => {
    it("fibonacciSequence(0) === [0]", () => {
      expect(fibonacciSequence(0)).toEqual([0]);
    });

    it("fibonacciSequence(1) === [0, 1]", () => {
      expect(fibonacciSequence(1)).toEqual([0, 1]);
    });
  });

  describe("에러 케이스", () => {
    it("음수 입력 시 Error throw", () => {
      expect(() => fibonacciSequence(-1)).toThrow(Error);
    });

    it("음수 입력 시 에러 메시지 확인", () => {
      expect(() => fibonacciSequence(-3)).toThrow(
        "n must be a non-negative integer"
      );
    });
  });
});
