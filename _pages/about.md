---
layout: single
title: "About"
permalink: /about/
description: "백엔드 개발자 제이든(김재형)을 소개합니다. 하는 일, 관심사, 오픈소스, 이 블로그에서 쓰는 글."
author_profile: false
---

<div class="profile">
  <img class="profile__avatar" src="https://github.com/cogito1016.png" alt="제이든(김재형)" width="88" height="88">
  <div>
    <p class="profile__name">제이든 <span>김재형 · Jayden</span></p>
    <p class="profile__role">Backend Developer · 2020년부터</p>
    <p class="profile__links">
      <a href="https://github.com/cogito1016" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a>
      <a href="https://www.linkedin.com/in/jaehyeong-kim-09a6a51b5/" target="_blank" rel="noopener"><i class="fab fa-linkedin" aria-hidden="true"></i> LinkedIn</a>
      <a href="/contact/"><i class="fas fa-envelope" aria-hidden="true"></i> 연락하기</a>
    </p>
  </div>
</div>

안녕하세요, 백엔드 개발자 제이든입니다.

2020년 풀스택 개발자로 시작해 지금은 백엔드에 집중하고 있습니다. 목적 조직(스쿼드)에서 일하면서 기능 하나를 만들 때도 "왜 느린지, 왜 이렇게 설계했는지"를 끝까지 따라가 보는 편입니다. 이 블로그는 그렇게 파고든 과정을 남겨 두는 곳입니다.

## 요즘 하는 일

- **성능 개선:** 초당 4,000건 호출되던 조회를 200건으로 줄이거나, 상품 수만큼 반복되던 쿼리를 한 번으로 묶는 일처럼 숫자로 확인할 수 있는 개선을 좋아합니다.
- **API와 데이터 설계:** 커서 기반 페이징, 요구사항이 바뀌어도 버티는 랭킹 시스템 같은 구조를 고민합니다.
- **AI 도구로 일하는 방식:** Claude Code와 MCP를 실무에 붙여 보고, 빨라진 만큼 무엇을 놓치는지도 같이 기록합니다.
- **오픈소스:** 직접 쓰려고 만든 도구를 공개하고, 쓰다가 만난 버그는 고쳐서 기여합니다.

## 기술 스택

<dl class="stack-list">
  <dt>Backend</dt><dd>NestJS, Node.js, TypeScript, Go, Python</dd>
  <dt>Data</dt><dd>MySQL, TypeORM, Knex</dd>
  <dt>Cloud</dt><dd>AWS</dd>
  <dt>AI</dt><dd>Claude Code, MCP, Bedrock, LangChain</dd>
  <dt>그 외</dt><dd>Swift/SwiftUI (사이드 프로젝트)</dd>
</dl>

## 오픈소스

- **[Jaydash](https://github.com/cogito1016/Jaydash):** 화면 옆에 붙어 있는 macOS 사이드 패널입니다. 일정, 시스템 상태, Docker, 메모, 터미널을 한곳에 모았고, 처음으로 공개한 오픈소스 프로젝트예요. ([만든 이야기](/open-source/jaydash-first-open-source/))
- **[SwiftTerm](https://github.com/migueldeicaza/SwiftTerm):** Jaydash에 쓰던 Swift 터미널 라이브러리에서 버그를 찾아 첫 PR을 보냈습니다. ([#889](https://github.com/migueldeicaza/SwiftTerm/pull/889))

## 처음 오셨다면

- [초당 4,000건의 호출을 200건으로 줄인 이야기](/db/reduceQureyRequest/)
- [MySQL UPDATE문의 함정, 다중 컬럼 업데이트는 순차적으로 진행된다](/db/the-trap-of-the-mysql-update-set-statement/)
- [Claude Code 실무 사용기: 4시간 만에 완성한 비즈니스 모듈](/ai-tool/Claude-Code-Practical-Application-Day-1/)
- [빠르게 만들 것인가, 제대로 배울 것인가](/ai-tool/ai-development-dilemma-productivity-vs-learning/)

글에 대한 의견이나 같이 이야기하고 싶은 주제가 있다면 [연락 페이지](/contact/)로 편하게 연락 주세요.
