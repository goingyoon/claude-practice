새 모듈을 TypeScript와 Rust 양쪽에 만들어줘.

인자: $ARGUMENTS (모듈 이름)

1. `ts/src/$ARGUMENTS.ts` 파일 생성 — 기본 export 함수 포함
2. `ts/tests/$ARGUMENTS.test.ts` 파일 생성 — vitest 테스트 포함
3. `rust/src/$ARGUMENTS.rs` 파일 생성 — pub fn과 #[test] 포함
4. `rust/src/lib.rs` 에 `pub mod $ARGUMENTS;` 추가
5. 생성 후 `/check` 명령어로 전체 검사 실행
