@echo off

@REM call npx playwright test tests/01-homepageUI.spec.ts tests/02-guestUserTest.spec.ts tests/03-createNewUser.spec.ts tests/04-addBalanceTest.spec.ts --workers=1
@REM call npx playwright test tests/01-homepageUI.spec.ts tests/02-guestUserTest.spec.ts tests/03-createNewUser.spec.ts tests/04-addBalanceTest.spec.ts --workers=1 --project="chromium"
@REM call npx playwright test tests/01-homepageUI.spec.ts tests/02-guestUserTest.spec.ts tests/03-createNewUser.spec.ts --workers=1 --project="mobile-chromium"
@REM call npx playwright test tests/02-guestUserTest.spec.ts
@REM call npx playwright test tests/02-guestUserTest.spec.ts --project="mobile-chromium" --project="chromium"
@REM call npx playwright test tests/02-guestUserTest.spec.ts --project="chromium"
call npx playwright test tests/03-createNewUser.spec.ts tests/04-addBalanceTest.spec.ts --workers=1 --project="mobile-chromium"
@REM call npx playwright test tests/03-createNewUser.spec.ts --workers=1 --project="chromium"
@REM call npx playwright test tests/05-addBalanceByCard.spec.ts
@REM call npx playwright test tests/01-homepageUI.spec.ts --project="chromium"

@REM call npx playwright test tests/03-createNewUser.spec.ts --project="mobile-chromium"
@REM call npx playwright test tests/01-homepageUI.spec.ts tests/02-guestUserTest.spec.ts --workers=1 --project="chromium" --project="mobile-chromium"
@REM call npx playwright test tests/01-homepageUI.spec.ts --project="mobile-chromium"
@REM call npx playwright test tests --workers=1
echo Now about to end...
echo HTML report is generated at ....\playwright-report\index.html
pause