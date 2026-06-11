export function fibonacci(n: number): number {
  if (n < 0) {
    throw new Error("n must be a non-negative integer");
  }
  if (n === 0) return 0;
  if (n === 1) return 1;

  let prev = 0;
  let curr = 1;
  for (let i = 2; i <= n; i++) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }
  return curr;
}

export function fibonacciSequence(n: number): number[] {
  if (n < 0) {
    throw new Error("n must be a non-negative integer");
  }

  const result: number[] = [];
  for (let i = 0; i <= n; i++) {
    result.push(fibonacci(i));
  }
  return result;
}
