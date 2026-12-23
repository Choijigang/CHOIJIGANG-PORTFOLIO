# 최지강 포트폴리오

## 여는 법
1. 압축을 풀고 VS Code에서 파일 > 폴더 열기로 이 폴더를 엽니다.
2. `index.html`을 더블클릭하면 브라우저에서 바로 열립니다.
   수정하면서 보려면 Live Server 확장을 설치하고 `index.html`을 우클릭해 Open with Live Server를 누릅니다.

## 어디를 고치나
| 바꿀 것 | 파일 |
| --- | --- |
| 작품 제목, 설명, 툴, Behance 링크 | `js/works.js` |
| 소개, 이력, 연락처, 메뉴 | `index.html` |
| 북항친수공원 상세, 메뉴별 소개 문장 | `js/app.js` |
| 색상, 글자 크기, 간격 | `css/style.css` (맨 위 `:root`가 대표 색상) |
| 이미지 | `img/` (같은 파일 이름으로 덮어쓰면 바뀝니다) |

이미지 이름: `cgv.jpg`는 대표 이미지, `cgv-f1`~`f7`은 완성 장면, `cgv-s1`~`s7`은 스케치입니다.
다른 영상도 같은 규칙입니다. (omega, fear, instax, gim, med, lotto)

## 영상 넣기
1. `video` 폴더를 만들고 `cgv.mp4`처럼 파일을 넣습니다.
2. `js/works.js`에서 그 작품의 `"video": ""`를 `"video": "video/cgv.mp4"`로 바꿉니다.
