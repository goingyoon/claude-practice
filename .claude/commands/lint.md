TypeScript와 Rust 코드를 모두 lint해줘.

1. `ts/` 디렉토리에서 `pnpm lint` 실행
2. `rust/` 디렉토리에서 `cargo clippy -- -D warnings` 실행
3. 에러나 경고가 있으면 각각 설명하고 수정해줘
4. 모두 통과하면 "lint 통과" 라고 알려줘
