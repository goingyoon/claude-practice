/// n번째 피보나치 수를 반환합니다.
/// 0-indexed: fibonacci(0) = 0, fibonacci(1) = 1, fibonacci(2) = 1, ...
pub fn fibonacci(n: u32) -> u64 {
    match n {
        0 => 0,
        1 => 1,
        _ => {
            let (mut a, mut b) = (0u64, 1u64);
            for _ in 2..=n {
                let next = a + b;
                a = b;
                b = next;
            }
            b
        }
    }
}

/// 0번째부터 n번째까지의 피보나치 수열을 벡터로 반환합니다.
pub fn fibonacci_sequence(n: u32) -> Vec<u64> {
    (0..=n).map(fibonacci).collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    // --- fibonacci 단일 값 테스트 ---

    #[test]
    fn test_fibonacci_boundary_0() {
        assert_eq!(fibonacci(0), 0);
    }

    #[test]
    fn test_fibonacci_boundary_1() {
        assert_eq!(fibonacci(1), 1);
    }

    #[test]
    fn test_fibonacci_normal_cases() {
        assert_eq!(fibonacci(2), 1);
        assert_eq!(fibonacci(3), 2);
        assert_eq!(fibonacci(4), 3);
        assert_eq!(fibonacci(5), 5);
        assert_eq!(fibonacci(10), 55);
        assert_eq!(fibonacci(20), 6765);
    }

    // --- fibonacci_sequence 테스트 ---

    #[test]
    fn test_fibonacci_sequence_boundary_0() {
        assert_eq!(fibonacci_sequence(0), vec![0]);
    }

    #[test]
    fn test_fibonacci_sequence_boundary_1() {
        assert_eq!(fibonacci_sequence(1), vec![0, 1]);
    }

    #[test]
    fn test_fibonacci_sequence_normal_cases() {
        assert_eq!(
            fibonacci_sequence(7),
            vec![0, 1, 1, 2, 3, 5, 8, 13]
        );
        assert_eq!(
            fibonacci_sequence(10),
            vec![0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55]
        );
    }
}
