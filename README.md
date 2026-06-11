# Claude Code 실습 프로젝트

Claude Code의 핵심 기능들을 TypeScript + Rust 환경에서 직접 만들어보며 학습한 프로젝트입니다.

## 프로젝트 구조

```
claude_practice/
├── CLAUDE.md                      # 프로젝트 규칙 (EARS 형식)
├── .mcp.json                      # MCP 서버 설정
├── .claude/
│   ├── settings.json              # Hooks 설정
│   └── commands/                  # 커스텀 슬래시 명령어 (Skills)
│       ├── check.md               # /check
│       ├── test.md                # /test
│       ├── lint.md                # /lint
│       └── new-module.md          # /new-module
├── dev.sh                         # tmux 개발환경 자동 세팅
├── ts/                            # TypeScript 실습
│   ├── src/
│   └── tests/
├── rust/                          # Rust 실습
│   └── src/
└── mcp/
    └── src/token-server.js        # 커스텀 MCP 플러그인
```

---

## 학습 내용

### 1. CLAUDE.md — EARS 형식으로 프로젝트 규칙 작성

**EARS(Easy Approach to Requirements Syntax)** 패턴으로 Claude가 이 프로젝트에서 어떻게 행동할지 명확하게 정의합니다.

| 패턴 | 예시 | 의미 |
|------|------|------|
| `The system shall` | `The system shall use 2-space indentation` | 항상 지켜야 할 규칙 |
| `WHEN` | `WHEN writing TypeScript...` | 특정 상황에서 발동 |
| `IF-THEN` | `IF tests fail, THEN fix root cause` | 조건부 행동 |
| `WHILE` | `WHILE making edits...` | 특정 상태 동안 유지 |
| `WHERE` | `WHERE a new module is created...` | 특정 위치에만 적용 |

**핵심:** CLAUDE.md는 세션마다 자동으로 로드되어 Claude의 행동 기준이 됩니다.

---

### 2. Hooks — 자동 반응 설정

`.claude/settings.json`에 설정하며, Claude가 툴을 사용할 때 자동으로 발동합니다.

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [{
          "type": "command",
          "command": "파일이 .ts면 pnpm lint 실행"
        }]
      }
    ],
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [{
          "type": "command",
          "command": "git commit 명령 전 lint + clippy 실행"
        }]
      }
    ]
  }
}
```

| 이벤트 | 시점 |
|--------|------|
| `PostToolUse` | Claude가 파일을 쓰거나 수정한 직후 |
| `PreToolUse` | Claude가 Bash 명령을 실행하기 직전 |

**핵심:** Hook은 VS Code 저장과 무관하게 **Claude가 툴을 쓸 때** 발동합니다.

---

### 3. Skills — 커스텀 슬래시 명령어

`.claude/commands/` 폴더에 마크다운 파일을 만들면 슬래시 명령어가 됩니다.

```
.claude/commands/check.md  →  /check
.claude/commands/test.md   →  /test
```

파일 내용이 그대로 Claude에게 전달되는 프롬프트가 됩니다.

```markdown
<!-- .claude/commands/check.md -->
커밋 전 전체 검사를 실행해줘. lint → test 순서로 진행해.
1. ts/에서 pnpm lint 실행
2. rust/에서 cargo clippy 실행
...
```

| 명령어 | 동작 |
|--------|------|
| `/check` | lint → test 전체 검사 |
| `/test` | TS + Rust 테스트 실행 |
| `/lint` | ESLint + cargo clippy |
| `/new-module <이름>` | TS + Rust 모듈 동시 생성 |

**Hooks vs Skills:**
- Hook → **자동** 발동 (Claude가 파일 수정할 때)
- Skill → **수동** 호출 (내가 `/명령어` 입력할 때)

---

### 4. MCP — 외부 도구 연결

MCP(Model Context Protocol)는 Claude에 외부 도구를 플러그인처럼 연결하는 프로토콜입니다.

```
Claude Code  ←→  MCP Server  ←→  파일시스템 / DB / API
```

**설정 방법:**
```bash
# CLI로 추가 (project 스코프 = .mcp.json에 저장)
claude mcp add --scope project <이름> -- <실행명령> [인자...]

# 목록 확인
claude mcp list
```

**스코프 종류:**

| 스코프 | 저장 위치 | 용도 |
|--------|-----------|------|
| `project` | `.mcp.json` | 팀 공유 (git 커밋) |
| `local` | `.claude/settings.local.json` | 개인 전용 |
| `user` | `~/.claude/settings.json` | 전체 프로젝트 공통 |

**주의:** `settings.json`의 `mcpServers` 키는 무시됩니다. 반드시 `.mcp.json` 또는 `claude mcp add`를 사용해야 합니다.

---

### 5. Agents — 병렬 서브에이전트

복잡한 작업을 독립적인 서브에이전트로 나눠 동시에 처리합니다.

```
오케스트레이터 (나)
 ├── Agent 1 → TypeScript fibonacci 구현  ┐ 동시 실행
 └── Agent 2 → Rust fibonacci 구현        ┘ (~30초)
                  ↕ 순차 실행 시 (~58초)
```

**언제 쓰나:**
- 작업이 서로 독립적일 때 (TS와 Rust는 충돌 없음)
- 여러 파일을 동시에 분석할 때
- 시간이 오래 걸리는 작업을 분산할 때

**언제 쓰면 안 되나:**
- 작업 A의 결과가 작업 B의 입력이 될 때 (순서 의존)
- 두 에이전트가 같은 파일을 수정할 때 (충돌)

---

### 6. tmux — 멀티 패널 개발환경

`dev.sh`를 실행하면 3개 패널이 자동으로 열립니다.

```
┌─────────────────────┬─────────────────────┐
│                     │                     │
│   Claude Code       │   cargo watch       │
│   (메인 채팅)        │   (자동 테스트)      │
│                     │                     │
├─────────────────────┴─────────────────────┤
│              일반 터미널                    │
└───────────────────────────────────────────┘
```

```bash
./dev.sh  # 전체 환경 한 번에 실행
```

**기본 단축키:**

| 단축키 | 동작 |
|--------|------|
| `Ctrl+b` + 방향키 | 패널 이동 |
| `Ctrl+b` + `d` | 세션 detach (백그라운드 유지) |
| `Ctrl+b` + `z` | 현재 패널 전체화면 토글 |
| `tmux attach -t claude-practice` | 세션 다시 연결 |

---

### 7. Teammate — 팀 공유 설정

어떤 파일을 git에 올리고 어떤 건 개인용으로 남길지 구분이 핵심입니다.

| 파일 | git 커밋 | 이유 |
|------|----------|------|
| `CLAUDE.md` | ✅ | 팀 전체가 같은 컨텍스트 |
| `.mcp.json` | ✅ | 같은 MCP 서버 사용 |
| `.claude/commands/` | ✅ | 같은 슬래시 명령어 |
| `.claude/settings.json` | ✅ | 팀 공통 Hooks |
| `.claude/settings.local.json` | ❌ | 개인 권한 설정 |
| `data/` | ❌ | 로컬 DB |
| `*/node_modules/` | ❌ | 빌드 결과물 |

**팀원 온보딩:**
```bash
git clone <repo>
cd claude_practice
./dev.sh
# Claude Code 시작 시 "trust MCP servers?" → y
```

---

### 8. Plugins — 커스텀 MCP 서버 직접 작성

MCP 서버를 직접 만들면 나만의 툴을 Claude에 연결할 수 있습니다.

```javascript
// mcp/src/token-server.js
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

const server = new McpServer({ name: "web3-token-server", version: "1.0.0" });

// 툴 정의: 이름, 설명, 파라미터 스키마, 핸들러
server.tool(
  "get_token_price",
  "심볼로 토큰 가격 조회",
  { symbol: z.string() },
  async ({ symbol }) => {
    // DB 조회 로직
    return { content: [{ type: "text", text: `ETH: $3200` }] };
  }
);
```

**제공 툴:**
- `get_token_price` — "ETH 가격 알려줘"
- `list_tokens` — "토큰 목록 보여줘"
- `add_token` — "Polygon 0.85달러로 추가해줘"

---

## 빠른 시작

```bash
# 1. 클론
git clone <repo-url>
cd claude_practice

# 2. 의존성 설치
cd ts && pnpm install && cd ..
cd mcp && pnpm install && cd ..

# 3. Rust 툴체인 (없는 경우)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# 4. 개발환경 시작
./dev.sh
```

## 기술 스택

| 영역 | 도구 |
|------|------|
| TypeScript | Node.js v24, pnpm, tsx, vitest, ESLint |
| Rust | cargo, cargo-watch, clippy |
| MCP | @modelcontextprotocol/sdk, node:sqlite |
| 환경 | tmux, Claude Code |
