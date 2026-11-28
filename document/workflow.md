# Project workflow

ဤဖိုင်သည် မူလ root `AGENTS.md` ကို အသုံးပြုသူ၏ တောင်းဆိုချက်အတိုင်း နာမည်ပြောင်းရွှေ့ထားသော maintenance workflow ဖြစ်သည်။ ပြင်ဆင်မှုမစမီ ဤဖိုင်၊ root `README.md` နှင့် သက်ဆိုင်ရာ `docs/` လမ်းညွှန်များကို ဖတ်ပါ။

## ထိန်းသိမ်းရေးစည်းမျဉ်းများ

- Keep `frontend/` (React UI), `backend/` (HTTP, authorization, persistence), and `shared/` (contracts and product configuration) separate.
- Before each implementation batch, search existing code with `rg` and reuse established logic and components. Run `npm run audit:duplicates` after the batch.
- Use `shared/src/contracts.ts` for runtime validation and API types, `shared/src/permissions.ts` for permission decisions, and `shared/src/config.ts` for product configuration. Never authorize from browser state.
- Reuse Header, Sidebar, DataTable, FormField, LoadingState, SectionHeading, ArtworkImage, and CategoryFilter components.
- Keep Supabase secret/service-role keys exclusively on the backend. All database tables use RLS; clients access application data through the API.
- Preserve Safari/iOS 12.5+ compatibility. Avoid flex `gap`, CSS `aspect-ratio`, optional browser APIs without fallbacks, and dependencies that require modern browser runtimes. Run production legacy syntax checks.
- Run `npm run check` before handing over substantial changes. Actual iPhone/Safari testing remains required before claiming device compatibility.
- Keep generated output, secrets, and local environment files out of Git. Use this repository's `github.com-wzhtoo` SSH alias; do not modify global Git or SSH account settings.

## ပြင်ဆင်မှုတစ်ကြိမ်စီ၏ အဆင့်များ

1. `git status --short` ဖြင့် လက်ရှိပြင်ဆင်မှုများကို စစ်ပါ။ အသုံးပြုသူ၏ အခြားပြင်ဆင်မှုများကို မဖျက်ပါနှင့်။
2. `rg` ဖြင့် ရှိပြီးသား component၊ helper နှင့် contract များကို ရှာပါ။ ထပ်နေသော logic ကို ပြန်မရေးဘဲ shared function/component ကို အသုံးပြုပါ။
3. UI ကို `frontend/`၊ HTTP/auth/database ကို `backend/`၊ API schemas/permissions/configuration ကို `shared/` တွင် ခွဲရေးပါ။
4. Header နှင့် responsive spacing ပြောင်းလျှင် desktop၊ tablet၊ mobile ကို ထည့်စဉ်းစားပါ။ Section navigation သည် rendered header အမြင့်ကို တိုင်းပြီး scroll ချိန်ရမည်။ URL တွင် hash မထည့်ပါနှင့်။
5. ပုံအသစ်များကို `frontend/public/images/` တွင် ထည့်ပြီး `shared/src/assets.ts` မှ path၊ dimensions နှင့် variants ကို စီမံပါ။ မူရင်း artwork ကို detail view တွင် အပြည့်ပြပါ။
6. ပြောင်းလဲမှုအတိုင်း သင့်လျော်သည့် check များ၊ batch တိုင်းအတွက် duplicate audit နှင့် လိုအပ်ပါက `npm.cmd run check` ကို ပြေးပါ။ ပြဿနာရှိလျှင် ဖြေရှင်းပြီးမှ ဆက်လုပ်ပါ။
7. ဖြစ်ပေါ်လာသော အပြောင်းအလဲ၊ အကြောင်းရင်း၊ စမ်းသပ်ချက်နှင့် ကျန်နေသည့် ကန့်သတ်ချက်များကို `document/project-history.md` တွင် ဖြည့်ပါ။ နေ့စွဲအတွက် Asia/Rangoon ကို သုံးပါ။
8. Commit မတိုင်မီ staged files၊ whitespace နှင့် secret/generated-file ပါဝင်မှုကို ပြန်စစ်ပါ။ Push လုပ်ရန် တောင်းဆိုထားလျှင် သတ်မှတ်ထားသော remote သို့ push ပြီး remote commit ကို ပြန်အတည်ပြုပါ။

## Local development

Repository root မှ run ပါ။ PowerShell execution policy ကြောင့် `npm.ps1` ပိတ်ထားလျှင် `npm.cmd` ကို သုံးပါ။

```powershell
npm.cmd ci
npm.cmd run dev
```

- Website: `http://localhost:5173`
- API health: `http://localhost:4100/health`
- Admin: `http://localhost:5173/admin`

ရှိပြီးသား dev server သို့မဟုတ် အသုံးပြုသူ၏ process ကို မပိတ်ပါနှင့်။ ကိုယ်တိုင်စတင်ထားသော ယာယီ preview process များကိုသာ စစ်ဆေးပြီးနောက် ရပ်ပါ။

## Verification

```powershell
npm.cmd run check
```

ဤ command သည် TypeScript၊ API/UI tests၊ duplicate audit၊ production build နှင့် legacy ES5 syntax check တို့ကို ဆောင်ရွက်သည်။ Browser automation မရသည့်အခါ HTTP နှင့် automated checks အောင်မြင်ခြင်းကို browser/device QA ပြီးစီးခြင်းအဖြစ် မဖော်ပြပါနှင့်။ Release မတိုင်မီ `docs/compatibility.md` အတိုင်း iPhone 7 နှင့် လိုအပ်သော browser များတွင် စမ်းပါ။

## Git account နှင့် publication

- Account: `wzhtoo`
- Branch: `main` (အခြား feature branch သတ်မှတ်ထားလျှင် ထို branch ကို သုံးပါ)
- Remote: `git@github.com-wzhtoo:wzhtoo/kyawzanmaung-store.git`
- SSH identity ကို ရှိပြီးသား `github.com-wzhtoo` alias က ရွေးချယ်သည်။
- ဤ environment တွင် port 22 မရသဖြင့် repository-local `core.sshCommand` သည် `ssh -p 443 -o Hostname=ssh.github.com` ဖြစ်သည်။ Global Git/SSH configuration ကို မပြောင်းပါနှင့်။
- Git identity မရှိလျှင် မှန်ကန်သော account ကို အရင်အတည်ပြုပြီး repository-local identity ကိုသာ သတ်မှတ်ပါ။
- Force push သို့မဟုတ် remote history ပြန်ရေးခြင်းကို သီးသန့်ခွင့်ပြုချက်မရှိဘဲ မလုပ်ပါနှင့်။
- Git push နှင့် Vercel/Render live deployment ကို သီးခြားလုပ်ငန်းစဉ်များအဖြစ် မှတ်တမ်းတင်ပါ။
