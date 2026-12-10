# 제이든의 개발 블로그

https://cogito1016.github.io

[Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) 테마(`remote_theme`, 4.28.1)를 쓰는 Jekyll 블로그입니다. GitHub Pages가 `main` 브랜치를 그대로 빌드합니다.

## 로컬에서 미리 보기

```bash
bundle install
bundle exec jekyll serve
```

## 구조

- `_posts/`: 글, `images/`: 글에 들어가는 이미지
- `_pages/`: About, Contact, 카테고리·태그·시리즈·연도별 목록
- `_includes/`, `_layouts/`: 테마에서 덮어쓴 파일 (다크 모드 버튼, 시리즈 박스, 푸터 링크)
- `_sass/blog-custom.scss`: 블로그 전용 스타일

## 자주 쓰는 설정

- 테마 업데이트: `_config.yml`의 `remote_theme` 버전을 올리면 됩니다. 덮어쓴 파일(`_layouts/single.html`, `_includes/masthead.html`, `_includes/footer.html`)은 새 버전과 비교해 주세요.
- 시리즈: 글 태그에 `"[series]키"`를 넣고, `_data/series.yml`에 표시 이름을 적습니다.
