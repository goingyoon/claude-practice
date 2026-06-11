#!/bin/bash
# Claude Code 개발 환경을 tmux로 한 번에 세팅

SESSION="claude-practice"
DIR="/Users/going/Desktop/gayoung/web3/claude_practice"

# 이미 세션이 있으면 attach
if tmux has-session -t "$SESSION" 2>/dev/null; then
  tmux attach -t "$SESSION"
  exit 0
fi

# 새 세션 생성 (왼쪽 위 — Claude Code)
tmux new-session -d -s "$SESSION" -c "$DIR" -x 220 -y 50

# 오른쪽 위 — cargo watch (Rust 자동 테스트)
tmux split-window -h -t "$SESSION" -c "$DIR/rust"
tmux send-keys -t "$SESSION:0.1" 'source "$HOME/.cargo/env" && cargo watch -x test 2>/dev/null || cargo test' Enter

# 아래 — 일반 터미널
tmux split-window -v -t "$SESSION:0.0" -c "$DIR"
tmux send-keys -t "$SESSION:0.2" 'echo "git 터미널 준비"' Enter

# 레이아웃 균형 조정
tmux select-layout -t "$SESSION" main-vertical

# Claude Code 창으로 포커스
tmux select-pane -t "$SESSION:0.0"
tmux send-keys -t "$SESSION:0.0" 'claude' Enter

# 세션 attach
tmux attach -t "$SESSION"
