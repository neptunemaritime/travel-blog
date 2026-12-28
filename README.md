# 여행 노트 블로그 운영 방법

빌드 도구 없이 HTML 파일만으로 된 블로그예요. `index.html`을 더블클릭하면 브라우저에서 바로 열려요.

## 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 첫 화면 |
| `style.css` | 디자인 (색, 글꼴, 배치) |
| `site.js` | **블로그 이름, 글 목록, 예정 글 목록.** 평소에는 이 파일만 고치면 돼요 |
| `posts/_template.html` | 새 글을 쓸 때 복사하는 틀 |
| `posts/*.html` | 발행한 글 |

## 블로그 이름 바꾸기
`site.js` 맨 위 `SITE.name`을 고치세요. 메뉴, 첫 화면, 바닥글이 함께 바뀌어요.

## 새 글 올리기
1. `posts/_template.html`을 복사해서 이름을 바꿔요. 예: `posts/gangneung-traditional-desserts.html` (영문 소문자와 하이픈만)
2. 복사한 파일에서 제목, 태그, 날짜, 본문, 출처를 채워요.
3. `site.js`의 `POSTS`에서 해당 글의 `ready`를 `true`로, `date`를 발행일로 바꿔요. 새 주제면 `POSTS` 맨 위에 하나 추가해요. `slug`는 파일 이름에서 `.html`을 뺀 것과 같아야 해요.
4. 예정 글 목록(`PLANNED`)에 있던 주제면 거기서 지워요.

5. `sitemap.xml`에 새 글 주소를 한 줄 추가해요.

## 검색과 공유 미리보기
- 각 HTML 위쪽의 `og:` 줄이 카카오톡 등에서 보이는 제목, 설명, 그림이에요. 대표 그림은 `images` 폴더에 있고 크기는 1200×630이에요.
- 주소는 `https://neptunemaritime.github.io/travel-blog/` 기준이에요. 다른 주소로 공개하면 HTML 파일과 `sitemap.xml`의 주소를 모두 바꿔야 해요.
- 블로그 이름을 바꾸면 HTML 위쪽의 `title`과 `og:` 줄, 대표 그림도 따로 바꿔야 해요.

## 인터넷에 공개하기 (무료)
- **Netlify Drop:** https://app.netlify.com/drop 에 `blog` 폴더를 통째로 끌어다 놓으면 `이름.netlify.app` 주소가 생겨요. 무료 가입을 해야 사이트가 계속 유지되고, 글을 고칠 때마다 다시 끌어다 놓으면 돼요.
- **Cloudflare Pages:** 무료 가입 후 "Upload assets"로 같은 폴더를 올려도 돼요.
