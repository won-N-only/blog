---
title: 샘플 포스트
description: 블로그 첫 글 — Quartz 기능 테스트를 겸한 샘플 포스트
tags:
  - mongodb
  - backend
date: 2026-07-21
---

> 이 글은 샘플입니다.

## Wiki Link

Obsidian 문법 체크: [[index|홈으로]]

## 코드 하이라이팅 체크

```javascript
const { MongoClient } = require("mongodb")

const client = new MongoClient("mongodb://localhost:27017")
await client.connect()
```

## Mermaid

```mermaid
graph LR
  A[Obsidian 글 작성] --> B[Git Push]
  B --> C[GitHub Actions]
  C --> D[Quartz Build]
  D --> E[GitHub Pages 배포]
```

## Callout

> [!tip] Obsidian Callout
> 체크
