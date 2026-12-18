---
layout: single
title: "기준이 없을 때, 주장 대신 근거로: 첫 오픈소스 PR이 머지되기까지"
description: "첫 오픈소스 PR에 메인테이너가 '잘 모르겠다, 받지 않는 쪽으로 기운다'고 답했습니다. 반박 대신 판단에 쓸 근거 하나를 찾아 건넸고, 결론이 바뀌었습니다. 그 근거를 어떻게 찾고, 고르고, 다시 물었는지 정리했습니다."
categories: "open-source"
tag: ["open-source", "swiftterm", "ghostty", "pull-request", "code-review", "retrospective"]
toc: true
---

첫 오픈소스 PR에 메인테이너가 이렇게 답했다. **"잘 모르겠다. 받지 않는 쪽으로 기운다."**  
며칠 뒤 같은 메인테이너가 **"Merging - thank you!"**라고 썼다.

그 사이에 한 일은 댓글 하나였다. 반박이 아니라 근거 하나를 건넨 댓글.  
그 근거를 어떻게 찾고, 어떻게 골라서, 어떻게 다시 물었는지 정리해본다.

## 1. 상황: 마침표 하나

[SwiftTerm](https://github.com/migueldeicaza/SwiftTerm)은 터미널 출력 속 파일 경로를 클릭할 수 있는 링크로 만들어준다.  
그런데 경로가 문장 끝에 오면 마침표까지 링크에 들어갔다. ([#882](https://github.com/migueldeicaza/SwiftTerm/issues/882))

```
The PR description is in /Users/alice/project/pr.md.
```

이 버그를 고쳐 [PR #889](https://github.com/migueldeicaza/SwiftTerm/pull/889)를 올렸다. PR을 올리기까지는 [지난 글](/open-source/jaydash-first-open-source/)에 썼다.

## 2. 메인테이너의 답: "잘 모르겠다"

며칠 뒤 메인테이너 Miguel de Icaza가 댓글을 남겼다.

> Someone suggested a PR linked here, but I am wondering if this belongs in SwiftTerm, and instead it should be a host decision on what to do with it, the link might show the dot, but the host could decide to have its own set of rules, or even validate the presence of the file before determining what to do.
>
> So I am leaning towards not handling this as a special case in SwiftTerm and delegating this to hosts.

마침표를 뗄지 말지는 SwiftTerm을 쓰는 앱이 정할 일 같다. 앱은 자기 규칙을 둘 수도 있고, 파일이 실제로 있는지 확인할 수도 있다. 그러니 라이브러리에서 특별 처리하지 않는 쪽으로 기운다.

세 가지가 눈에 들어왔다.

- **코드에 대한 지적이 아니었다.** 정규식이 틀렸다는 말은 없다. "이 판단을 어디서 하느냐"의 문제였다.
- **결론이 아니었다.** "I am wondering", "leaning towards". 아직 기준을 정하지 못한 상태라는 뜻으로 읽혔다.
- **"special case"라는 표현.** 그는 이 PR을 마침표 예외 처리를 하나 더 얹는 일로 보고 있었다.

기준이 없다면 재료를 하나 더 건넬 수 있다. 그래서 반박할 말이 아니라 근거를 찾기로 했다.

## 3. 근거 찾기: 정규식은 어디서 왔나

PR을 만들 때 이미 본 게 있었다. 이 수정은 다른 오픈소스 터미널 **Ghostty의 커밋을 옮겨온 것**이었다. 이게 근거가 되려면, SwiftTerm이 정말 Ghostty를 따르는 프로젝트인지 확인해야 했다.

코드와 기록을 다시 봤다.

- 지금의 링크 감지를 들여온 커밋의 제목이 "Replace poor man's link matching with **Ghostty's regex**"였다. Miguel 본인의 커밋이다.
- 정규식 변수 이름은 `ghosttyImplicitLinkRegex`, 테스트 파일 이름은 `GhosttyImplicitLinkDetectionTests.swift`. 테스트 케이스도 Ghostty에서 가져왔다.
- 코드 주석 곳곳에 "This limit matches Ghostty" 같은 말이 있었고, Miguel이 직접 쓴 다른 이슈에서도 "xterm과 Ghostty에서는 이렇게 동작한다"를 기대 동작의 근거로 들고 있었다.

그리고 Ghostty 쪽에서는 [ff61ef60dc](https://github.com/ghostty-org/ghostty/commit/ff61ef60dca4db5d846adee62b17d746a94f07fc) 커밋으로 경로 끝 문장부호를 빼도록 기본 정규식을 바꿨고, `./spaces-end.` 테스트의 기대값도 `./spaces-end`로 고쳤다.

정리하면 이렇다. **SwiftTerm에는 이미 Ghostty에서 온 정책이 들어가 있고, 그 출처가 바뀌었다.**  
"라이브러리가 정책을 가질까"는 이미 답이 나와 있었다. 남은 질문은 "가진 정책을 출처와 맞출까"였다.

반대로 불리한 사실도 하나 있었다. Miguel은 예전 다른 이슈에서도 링크 범위 문제를 앱 쪽에서 풀자고 한 적이 있었다. 원래 그런 성향이라는 뜻이다.  
그래서 이 근거로 결론이 바뀔지는 알 수 없었다. 받아들여지지 않아도 괜찮았다. 사실 하나를 보태는 것까지가 내 몫이라고 생각했다.

## 4. 근거 고르기: 과장 빼기

근거를 정한 뒤, 문장에 들어갈 사실을 하나씩 다시 확인했다. 확인하고 나서 고친 곳만 네 군데다.

| 처음 쓴 표현 | 확인해보니 | 바꾼 표현 |
| --- | --- | --- |
| Ghostty의 기본 정규식을 바꿨다 | 당시 Ghostty **main 브랜치**에만 있었고, 정식 릴리스에는 아직 없었다 | on Ghostty's main branch |
| SwiftTerm이 Ghostty에서 멀어질 것이다(drift) | 이미 지금 결과가 다르다 | currently give different results |
| fixture | 실제로는 테스트 케이스 하나 | test case |
| 앱이 그 위에서 처리하면 된다 | 막연하다. 앱이 쓰는 API가 있다 | `requestOpenLink` |

근거가 하나뿐이니, 그 하나가 조금이라도 부풀려져 있으면 안 됐다.

## 5. 다시 묻기: 상대를 고치지 않는 문장

어려운 건 말투였다. SwiftTerm을 만들고 오래 유지보수해온 사람은 그다. 내가 모르는 히스토리가 있을 것이고, 처음 보는 외부 개발자의 개발론을 들을 이유는 없다.

그래서 초안에서 이런 걸 뺐다.

- **"this isn't a SwiftTerm-specific rule"** → "그게 아니라"처럼 상대 말을 바로잡는 문장이라 뺐다. 대신 "In case it's a useful data point"로 시작했다.
- **"If you'd still rather..."** → "still"이 "그래도 고집하신다면"처럼 읽힐 수 있어서 뺐다.
- **"호스트 쪽 방식도 돕겠다"** → 정중하지만 과했다. 뺐다.

그리고 그의 입장에 일리가 있다는 걸 먼저 인정하고, 결정은 그에게 남겼다. 실제로 올린 댓글이다.

> Thanks for taking the time to look at this! In case it's a useful data point: this change mirrors ghostty-org/ghostty@ff61ef60dc (Nov 23), which updated the default link regex on Ghostty's main branch, including the expected result of its `./spaces-end.` test case. Since SwiftTerm's implicit link detection is based on Ghostty's regex, the two currently give different results for paths followed by punctuation.
>
> That said, I understand the case for leaving this to hosts, and they can check links in `requestOpenLink` with either behavior. If you prefer that direction, I'm happy to close this PR.

사실 하나, 그의 입장 인정, 닫을 준비. 이 세 가지가 전부다.

## 6. 결론이 바뀐 순간

얼마 뒤 답이 왔다.

> I am not sure what to do. On the one hand, embedding the policy and changing the policy into the library seems like a bad idea, but at the same time, we already have embedded that policy - I think I have painted myself into a corner.
>
> Ok, I think that I have to accept that I already embedded a policy and live with this. Let me review the code and compare to ghostty.

결론을 바꾼 건 **"we already have embedded that policy"**라는 인식이었다.  
처음에 그는 이 PR을 "정책을 새로 넣는 일(special case)"로 봤다. 근거를 본 뒤에는 "이미 넣은 정책을 출처에 맞추는 일"로 봤다. 질문 자체가 바뀌니 답도 바뀌었다.

그는 Ghostty와 직접 비교해본 뒤 머지했다. **"Merging - thank you!"**

## 마치며

정해진 기준이 없을 때, 외부 기여자가 할 수 있는 건 주장이 아니라 판단에 쓸 근거를 건네는 것이었다.

---

그리고 이 과정에서 새삼 한 번 더 느낀 게 있다.

돌아보면 근거를 건넬 기회는 Miguel의 첫 댓글에서 왔다. 그는 결론 대신 "잘 모르겠다"고 먼저 말했다.  
나중에 알고 보니 Miguel은 GNOME을 함께 시작했고, Mono를 이끌었고, Xamarin을 공동 창업한 개발자였다.  
그렇게 오래 해온 사람도 모른다고 말한다.

부끄럽지만 나는 아직도 "모른다"는 말이 무섭다. 그 말을 꺼내기 전에 늘 한 번 더 망설인다.  
이번에 그 말이 좋은 대화로 이어지는 걸 다시 봤다. 이제 그 두려움을 조금씩 덜어내 봐야겠다.
