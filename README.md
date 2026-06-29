# 라임 뮤직아카데미

단일 `index.html` 모바일 웹앱을 Capacitor로 감싼 iOS/Android 네이티브 앱입니다. 웹 레이어는 `www/`에 있고, Vercel 정적 배포도 같은 폴더를 사용합니다.

## 실행

```bash
npm install
npm run serve
npm run build
npm run cap:sync
```

- 로컬 웹 확인: `http://localhost:5173/#/`
- Capacitor 앱 ID: `com.limemusic.academy`
- Capacitor 앱명: `라임뮤직아카데미`
- Vercel 출력 폴더: `www`

## 네이티브 빌드

Android 빌드에는 Android Studio, Java/JDK, Android SDK가 필요합니다.

```bash
npm run cap:android
```

iOS 빌드는 macOS와 Xcode가 필요합니다.

```bash
npm run cap:ios
```

## 오디오

실제 음원은 `www/assets/audio/`에 넣습니다. 없는 음원을 코드로 합성하지 않습니다.

```js
sampleAudio: "assets/audio/ocarina-sample.mp3",
notes: [
  { label: "도", src: "assets/audio/ocarina/c5.mp3" }
]
```

`sampleAudio`가 비어 있으면 샘플 버튼은 렌더링되지 않고, `notes`에 실제 `src`가 없으면 미니 연주 버튼도 렌더링되지 않습니다.

## 로컬 알림

상세 화면의 알림 버튼은 해당 악기 상담 리마인더를 기기 내부에 예약합니다. 서버, 회원 계정, 원격 푸시는 사용하지 않습니다.

- 저장 키: `lime:reminders`
- 알림 플러그인: `@capacitor/local-notifications`
- Android 권한: `POST_NOTIFICATIONS`
- 정확 알람 권한: 미사용
- 알림 탭 동작: 해당 악기 상세 해시 라우트로 이동

## 홈 개인화

홈 화면은 악기명, 소개 문구, 추천 대상, 커리큘럼을 검색 대상으로 사용합니다. 즐겨찾기와 로컬 리마인더는 같은 로컬 저장소 데이터를 읽어 `내 보관함`, `즐겨찾기`, `리마인더` 필터에 즉시 반영합니다.

- 즐겨찾기 저장 키: `lime:favs`
- 리마인더 저장 키: `lime:reminders`
- 홈 필터: `전체`, `즐겨찾기`, `리마인더`, `비교함`

## 악기 비교함

홈 카드와 상세 화면의 비교 버튼은 최대 3개 악기를 로컬 비교함에 담습니다. `#/compare` 화면에서 일정, 정원, 첫 수강료, 추천 대상, 커리큘럼을 나란히 확인하고 비교한 악기명으로 상담 메일을 시작할 수 있습니다.

- 비교함 저장 키: `lime:compare`
- 비교 가능 개수: 최대 3개
- 홈 필터: `비교함`

## 상담 플래너

`#/consult` 화면은 관심 악기, 현재 수준, 희망 상담/수업 시간, 연락처, 문의 내용을 로컬 초안으로 저장하고 `applyMailto` 메일 본문으로 연결합니다. 서버 저장, 회원가입, 원격 전송은 사용하지 않습니다.

- 상담 초안 저장 키: `lime:consult-draft`
- 진입점: 홈 상담 플래너, 상세 상담 CTA, 비교함 상담 CTA
- 기본 선택 악기: 상세 진입 악기, 비교함, 즐겨찾기 순서로 자동 반영

## OTA 기준

OTA 플러그인은 Capgo `@capgo/capacitor-updater`를 사용합니다. 현재 기본 정책은 백그라운드 갱신(`atBackground`)과 `notifyAppReady()` 기반 자동 롤백입니다.

| 변경 항목 | 처리 | 이유 |
| --- | --- | --- |
| `INSTRUMENTS`/`ACADEMY` 데이터, 수강료, 강사, FAQ | OTA 가능 | `www/` 웹 레이어 |
| CSS, 화면 문구, `--accent` 색상 | OTA 가능 | `www/` 웹 레이어 |
| `www/assets/` 이미지/오디오 추가 또는 교체 | OTA 가능 | 번들 웹 자산 |
| 즐겨찾기, 공유, 햅틱 JS 로직 수정 | OTA 가능 | `www/` 웹 레이어 |
| Capacitor 플러그인 추가/삭제 | 스토어 재제출 | 네이티브 바이너리 변경 |
| Android/iOS 권한, 알림 아이콘, AppDelegate, 아이콘, 스플래시 | 스토어 재제출 | 네이티브 프로젝트 변경 |
| 앱 ID, 앱명, 번들 버전 변경 | 스토어 재제출 | 스토어 메타/바이너리 변경 |

한 줄 기준: `www/` 폴더 안 파일만 바뀌었으면 OTA, 그 밖의 네이티브 파일이 바뀌었으면 스토어 재제출입니다.

## 배포

GitHub `main`에 push되면 연결된 Vercel 프로젝트가 자동 배포합니다. `vercel.json`은 정적 출력 폴더를 `www`로 고정합니다.

## 심사 메모

앱은 단순 웹뷰가 아니라 번들 오프라인 콘텐츠, Web Audio 기반 샘플 재생 준비, 즐겨찾기, OS 공유 시트, 햅틱, 로컬 알림 리마인더, 네이티브 아이콘/스플래시를 제공합니다. 원격 푸시와 사용자 추적은 사용하지 않습니다.
