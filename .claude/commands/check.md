커밋 전 전체 검사를 실행해줘. lint → test 순서로 진행해.

1. `ts/` 에서 `pnpm lint` 실행
2. `rust/` 에서 `cargo clippy -- -D warnings` 실행
3. lint 통과하면 `ts/` 에서 `pnpm test` 실행
4. lint 통과하면 `rust/` 에서 `cargo test` 실행
5. 하나라도 실패하면 멈추고 원인을 설명해줘
6. 전부 통과하면 "커밋 준비 완료 ✅" 라고 알려줘
