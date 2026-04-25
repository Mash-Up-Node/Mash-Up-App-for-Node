# Mash-Up Mobile Lab

Nx + SolidJS + TypeScript + vanilla-extract + Capacitor 기반의 모바일 웹/하이브리드 앱 워크스페이스입니다.

현재 실제 워크스페이스 루트는 이 폴더입니다.

```bash
cd /path/to/mini-project-fe
```

## 스택

- Nx
- SolidJS
- TypeScript
- vanilla-extract
- Vite
- Vitest
- Playwright
- Capacitor
- Android Studio
- Xcode

## 필수 환경

- Node.js 22 이상 권장
- pnpm 9 이상
- Java 21
- Android Studio
- Xcode

권장 확인 명령:

```bash
node -v
pnpm -v
java -version
xcodebuild -version
```

`java -version`은 `21`이어야 Android CLI 빌드가 정상 동작합니다.

## 설치

```bash
cd /path/to/mini-project-fe
pnpm install
```

## 주요 경로

- 웹 앱: `apps/mobile`
- 웹 빌드 결과물: `apps/mobile/dist`
- Android 프로젝트: `apps/mobile/android`
- iOS 프로젝트: `apps/mobile/ios/App`
- Capacitor 설정: `apps/mobile/capacitor.config.ts`

## 앱 코드 구조

현재 앱 코드는 `mobile` 전용 구조로 정리되어 있습니다.

```txt
apps/mobile/src/
  app/
  features/
  pages/
  shared/
```

- `app`
  앱 셸, 전역 상태, 진입 컴포넌트
- `features`
  화면 사이에서 재사용되는 기능 단위 UI
- `pages`
  로그인, 세미나, 마이페이지 같은 화면 단위
- `shared`
  공용 UI, mock 데이터, 이후 들어올 mobile 전용 API 계층

## 핵심 개념

### 실행 페이즈

현재 앱은 API 연결 방식에 따라 세 가지 페이즈를 사용합니다.

- `mock`: 앱 내부 mock adapter를 사용합니다.
- `development`: 로컬에서 띄운 백엔드 서버에 연결합니다.
- `production`: 배포 또는 외부 서버에 연결합니다.

```bash
pnpm web:mock
pnpm web:development
pnpm web:production
```

로컬 백엔드 서버 기본 주소는 다음과 같습니다.

- 브라우저/iOS 시뮬레이터: `http://localhost:3000`
- Android 에뮬레이터: `http://10.0.2.2:3000`

Android 에뮬레이터는 `localhost`가 Mac이 아니라 에뮬레이터 자신을 가리키기 때문에 별도 development 빌드 명령을 사용합니다.

### `build`

웹 앱을 실제 배포 산출물로 만듭니다.

```bash
pnpm nx build @mashup/mobile
```

결과물은 `apps/mobile/dist`에 생성됩니다.

### `sync`

방금 만든 웹 산출물을 Android/iOS 프로젝트에 복사하고 Capacitor 설정을 반영합니다.

```bash
pnpm --filter @mashup/mobile exec cap sync
```

플랫폼별로 나눠서도 가능합니다.

```bash
pnpm --filter @mashup/mobile exec cap sync android
pnpm --filter @mashup/mobile exec cap sync ios
```

### `open`

네이티브 프로젝트를 IDE에서 엽니다.

```bash
pnpm --filter @mashup/mobile run cap:open:android
pnpm --filter @mashup/mobile run cap:open:ios
```

정리하면:

- 웹만 확인할 때: `dev`
- 네이티브 앱에 웹 변경을 반영할 때: `build -> sync`
- Android Studio / Xcode에서 실행할 때: `open`

## 자주 쓰는 명령

모든 명령은 워크스페이스 루트에서 실행하는 것을 기준으로 합니다.

```bash
cd /path/to/mini-project-fe
```

웹 개발 서버:

```bash
pnpm dev
```

웹 프로덕션 빌드:

```bash
pnpm build
```

단위 테스트:

```bash
pnpm test
```

E2E 테스트:

```bash
pnpm e2e
```

## 웹 실행

개발 서버:

```bash
pnpm dev
```

기본 개발 서버는 `http://localhost:4200`입니다.

프로덕션 빌드:

```bash
pnpm nx build @mashup/mobile
```

Vite preview를 쓰고 싶다면:

```bash
cd apps/mobile
pnpm exec vite preview
```

기본 preview 포트는 `4310`입니다.

## Android 실행

### 1. 웹 변경 반영

```bash
cd /path/to/mini-project-fe
pnpm nx build @mashup/mobile
pnpm --filter @mashup/mobile exec cap sync android
```

### 2. Android Studio 열기

```bash
pnpm --filter @mashup/mobile run cap:open:android
```

### 3. 에뮬레이터 또는 실기기에서 실행

Android Studio에서:

1. 디바이스 또는 에뮬레이터 선택
2. `Run` 클릭

이 방식은 APK 파일을 직접 만들지 않아도 바로 앱을 설치해서 실행해줍니다.

## Android 산출물 빌드

Android 빌드는 Android 프로젝트 폴더에서 실행합니다.

```bash
cd /path/to/mini-project-fe/apps/mobile/android
```

### Debug APK

로컬 테스트용 APK입니다.

```bash
./gradlew assembleDebug
```

생성 경로:

- `app/build/outputs/apk/debug/app-debug.apk`

### Release APK

스토어 업로드용이 아니라, 수동 배포나 사내 테스트용으로 주로 씁니다.

```bash
./gradlew assembleRelease
```

일반적으로 생성 경로:

- `app/build/outputs/apk/release/app-release.apk`

실제 배포용으로 쓰려면 서명 설정이 필요합니다.

### Android App Bundle (`.aab`)

Google Play 업로드용 산출물입니다.

```bash
./gradlew bundleRelease
```

일반적으로 생성 경로:

- `app/build/outputs/bundle/release/app-release.aab`

실제 Play Console 업로드용으로 쓰려면 release signing 설정이 필요합니다.

## Android 배포 흐름

### 테스트용 APK

1. 웹 빌드
2. Android sync
3. `assembleDebug`
4. `app-debug.apk`를 기기에 설치

```bash
cd /path/to/mini-project-fe
pnpm nx build @mashup/mobile
pnpm --filter @mashup/mobile exec cap sync android

cd apps/mobile/android
./gradlew assembleDebug
```

### Google Play 배포용 AAB

1. 버전 코드/버전 이름 업데이트
2. 웹 빌드
3. Android sync
4. release signing 설정
5. `bundleRelease`
6. Play Console 업로드

```bash
cd /path/to/mini-project-fe
pnpm nx build @mashup/mobile
pnpm --filter @mashup/mobile exec cap sync android

cd apps/mobile/android
./gradlew bundleRelease
```

Android 버전 정보 위치:

- `apps/mobile/android/app/build.gradle`
  - `versionCode`
  - `versionName`

## iOS 실행

### 1. 웹 변경 반영

```bash
cd /path/to/mini-project-fe
pnpm nx build @mashup/mobile
pnpm --filter @mashup/mobile exec cap sync ios
```

### 2. Xcode 열기

```bash
pnpm --filter @mashup/mobile run cap:open:ios
```

현재 스크립트는 `/Applications/Xcode.app` 기준으로 Xcode를 엽니다.

### 3. 시뮬레이터 또는 실기기에서 실행

Xcode에서:

1. 상단 target으로 `App` 선택
2. 시뮬레이터 또는 연결된 기기 선택
3. `Run` 클릭

## iOS Archive / IPA / App Store 배포

iOS는 Android처럼 `gradlew assemble...` 한 줄로 IPA를 만드는 흐름보다는, Xcode `Archive` 중심으로 생각하는 게 가장 안전합니다.

### 권장 배포 흐름

1. 웹 빌드
2. iOS sync
3. Xcode에서 프로젝트 열기
4. Signing & Capabilities 확인
5. `Product -> Archive`
6. Organizer에서 배포 방식 선택

```bash
cd /path/to/mini-project-fe
pnpm nx build @mashup/mobile
pnpm --filter @mashup/mobile exec cap sync ios
pnpm --filter @mashup/mobile run cap:open:ios
```

### TestFlight / App Store Connect 업로드

Organizer에서:

1. `Distribute App`
2. `App Store Connect`
3. 업로드 진행

이 흐름이 일반적인 App Store 배포 경로입니다.

### IPA 파일로 export

Organizer에서:

1. `Distribute App`
2. `Ad Hoc` 또는 `Development` 또는 `Export`
3. `.ipa` 생성

`.ipa`는 export 시점에 저장 경로를 직접 선택하므로 고정된 파일 경로가 없습니다.

## iOS 버전 정보

iOS 버전 정보 위치:

- `apps/mobile/ios/App/App.xcodeproj/project.pbxproj`
  - `MARKETING_VERSION`
  - `CURRENT_PROJECT_VERSION`

보통은 Xcode `General` 탭에서 수정하는 편이 더 안전합니다.

## 권장 실무 루틴

### 웹 UI만 볼 때

```bash
cd /path/to/mini-project-fe
pnpm dev
```

### Android/iOS 둘 다 최신 웹 변경 반영

```bash
cd /path/to/mini-project-fe
pnpm nx build @mashup/mobile
pnpm --filter @mashup/mobile exec cap sync
```

### Android 앱 열기

```bash
pnpm --filter @mashup/mobile run cap:open:android
```

### iOS 앱 열기

```bash
pnpm --filter @mashup/mobile run cap:open:ios
```

## 트러블슈팅

### Android에서 `invalid source release: 21`

터미널 Java가 21이 아닐 때 발생합니다.

확인:

```bash
java -version
```

이 프로젝트는 Java 21 기준으로 맞춰져 있습니다.

### iOS에서 Xcode가 안 열리거나 다른 앱이 열림

현재 `cap:open:ios`는 `/Applications/Xcode.app`를 직접 지정합니다.

그래도 안 열리면:

1. Xcode가 실제로 `/Applications/Xcode.app`에 있는지 확인
2. Xcode를 한 번 직접 실행
3. 필요하면 Xcode 재설치

### 네이티브 앱에 웹 변경이 안 보임

대부분 `sync`를 빼먹은 경우입니다.

```bash
pnpm nx build @mashup/mobile
pnpm --filter @mashup/mobile exec cap sync
```

## 체크리스트

### Android 테스트 APK

- `pnpm nx build @mashup/mobile`
- `pnpm --filter @mashup/mobile exec cap sync android`
- `./gradlew assembleDebug`
- `app-debug.apk` 설치

### Android Play 배포

- `versionCode`, `versionName` 업데이트
- 웹 빌드
- Android sync
- signing 설정
- `./gradlew bundleRelease`
- `.aab` 업로드

### iOS TestFlight / App Store 배포

- 버전 업데이트
- 웹 빌드
- iOS sync
- Xcode 열기
- Signing 확인
- Archive
- App Store Connect 업로드 또는 IPA export
