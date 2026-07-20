# 기술 블로그

백엔드 개발을 하며 겪은 것들을 기록합니다.

🔗 **https://won-n-only.github.io/blog/**

## 구조

```
content/
├── troubleshooting/  # 시행착오 — 문제 → 원인 → 해결
├── cs/               # CS 개념 정리
├── dev/              # 구현·설계 경험, 아키텍처
├── etc/              # 회고, 컨퍼런스, 책
└── attachments/      # 이미지 등 첨부파일
```

폴더는 글 종류, 기술 구분은 태그(`tags: [mongodb]`)로 합니다.

글은 전부 `content/` 안의 Markdown 파일입니다. Obsidian으로 `content/` 폴더를 vault로 열어 작성합니다.

## 워크플로우

```
Obsidian에서 글 작성 → git push → GitHub Actions → 자동 배포
```

`main` 브랜치에 push하면 [GitHub Actions](.github/workflows/deploy.yml)가 빌드해서 GitHub Pages로 배포합니다.

Built with [Quartz](https://quartz.jzhao.xyz/) · MIT License
