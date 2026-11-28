# Project history — Kyaw Zan Maung

ဤမှတ်တမ်းသည် လက်ရှိ session အတွင်း ပြုလုပ်ပြီးသော အလုပ်များကို အနှစ်ချုပ်ထားသည်။ နေ့စွဲများသည် Asia/Rangoon ကို အသုံးပြုထားပြီး အောက်ပါ batch အားလုံးသည် **2026-11-28** တွင် ဖြစ်ပေါ်ခဲ့သည်။

## Project foundation

- အသုံးပြုသူ၏ Figma artist portfolio ကို အခြေခံပြီး အလွတ် GitHub repository မှ စတင်တည်ဆောက်ခဲ့သည်။
- `frontend/` တွင် React 18၊ TypeScript၊ MUI 5 နှင့် Vite ကို သုံးထားသည်။
- `backend/` တွင် Express API၊ Supabase repository၊ server-side token/permission verification၊ request validation နှင့် rate limits ထည့်ထားသည်။
- `shared/` တွင် API schemas/types၊ permission map၊ brand/navigation/category configuration နှင့် sample catalog ကို တစ်နေရာစီမှ စီမံထားသည်။
- Portfolio filters၊ artwork dialogs၊ blog sliders၊ newsletter/contact forms၊ admin artwork editor နှင့် dashboard counts ပါဝင်သည်။
- Supabase migration/seed၊ Vercel frontend configuration၊ Render backend Blueprint နှင့် CI verification ထည့်ထားသည်။
- Supabase မချိတ်ရသေးချိန်တွင် catalog သည် read-only demo ဖြစ်ပြီး form submission များကို အမှန်တကယ် မသိမ်းနိုင်သေးကြောင်း ပြသသည်။

## Original image integration

အသုံးပြုသူပေးထားသော archive များနှင့် desktop reference ကို စစ်ဆေးခဲ့သည်။

- `images-20261128T152835Z-1-001.zip`
- `images-20261128T152930Z-1-001.zip`
- `KyawZanMaung.com.zip`
- `Desktop - 1.png`

လိုအပ်သော image ဖိုင် ၄၀ ကို `frontend/public/images/` တွင် ထည့်ထားပြီး logo၊ hero၊ Portfolio၊ Blog၊ Frames၊ About နှင့် footer တွင် နေရာချထားသည်။

- `shared/src/assets.ts` သည် path၊ intrinsic dimensions၊ thumbnail/frame variants နှင့် aliases တို့၏ source of truth ဖြစ်သည်။
- Gallery တွင် designer crop ကို သုံးပြီး detail dialog တွင် မူရင်း artwork အပြည့်ကို ပြသည်။ Blog controls များကို UI မှ render လုပ်ထားသည်။
- Frames နှင့် footer recent works အစီအစဉ်ကို `siteConfig.collections` မှ စီမံထားသည်။
- ယခင် full-page preview screenshot slices နှင့် ယာယီ favicon ကို ဖယ်ရှားထားသည်။
- Image ဖိုင် ၄၀ လုံး decode/dimensions စစ်ဆေးမှုနှင့် production image URL HTTP checks အောင်မြင်ခဲ့သည်။ Sample catalog တွင် artwork record ၂၁ ခု ပါဝင်သည်။

## Clean navigation URLs

- `/#about` စသည့် hash URL များကို `/about`၊ `/blog`၊ `/portfolio`၊ `/frames` နှင့် `/contact` အဖြစ် ပြောင်းထားသည်။ Home URL သည် `/` ဖြစ်သည်။
- Menu၊ footer၊ portfolio button နှင့် contact links တို့သည် shared route configuration ကို သုံးသည်။
- အဟောင်း hash bookmarks များကို clean path သို့ ပြောင်းပြီး query parameters ကို ထိန်းထားသည်။
- တိုက်ရိုက် URL ဖွင့်ခြင်း၊ refresh၊ asynchronous collection loading နှင့် browser Back/Forward ကို ထည့်သွင်းစဉ်းစားထားသည်။
- ဤ batch အပြီး automated tests ၁၈ ခု၊ duplicate audit၊ build နှင့် legacy syntax checks အောင်မြင်ခဲ့သည်။

## Persistent header and workflow documentation

အသုံးပြုသူက view အားလုံးတွင် scroll လုပ်ချိန် header ကို ဆက်မြင်လိုကြောင်း တောင်းဆိုခဲ့သည်။

- Public site header ကို `position: fixed` ပြောင်းပြီး section အားလုံးပေါ်တွင် စာဖတ်လို့ရစေမည့် နောက်ခံနှင့် stacking level သတ်မှတ်ထားသည်။ Drawer နှင့် dialogs သည် header အပေါ်တွင် ဆက်ပေါ်နိုင်သည်။
- Desktop၊ tablet၊ mobile header အမြင့်များကို CSS variables မှ စီမံပြီး iPhone safe-area အတွက် padding ထည့်ထားသည်။
- Shared `scrollToContent` helper သည် rendered header အမြင့်နှင့် spacing ကို တိုင်းပြီး heading မဖုံးအောင် scroll ချိန်ပေးသည်။ Older Safari တွင် CSS scroll padding တစ်ခုတည်းကို မမှီခိုပါ။
- Navigation regression tests တွင် desktop၊ mobile နှင့် tablet header offsets ကို စစ်ထားသည်။
- အသုံးပြုသူ၏ တောင်းဆိုချက်အတိုင်း root `AGENTS.md` ကို `document/workflow.md` သို့ နာမည်ပြောင်းရွှေ့ပြီး လက်တွေ့အလုပ်လုပ်ရန် workflow၊ checks၊ Git account နှင့် publication အဆင့်များ ဖြည့်ထားသည်။
- ဤ `document/project-history.md` ကို အသစ်ဖန်တီးပြီး README မှ documentation links ပြင်ထားသည်။ လက်ရှိ technical guides များကို `docs/` တွင် ဆက်ထားသည်။

## Git delivery

- GitHub repository: `wzhtoo/kyawzanmaung-store`
- Delivery branch: `main`
- အသုံးပြုသူ၏ `github.com-wzhtoo` SSH alias ဖြင့် `wzhtoo` account authentication ကို အတည်ပြုထားသည်။
- Initial repository တွင် commit မရှိသေးသဖြင့် ပထမ source snapshot တွင် ယခုအထိ တည်ဆောက်ထားသော application၊ မူရင်း assets၊ tests၊ deployment configurations နှင့် documentation များ ပါဝင်သည်။
- Generated build output၊ `node_modules`၊ local environment/secret ဖိုင်များကို Git ထဲ မထည့်ပါ။ Commit/push ရလဒ်ကို Git history နှင့် remote `main` မှ စစ်နိုင်သည်။

## Verification and remaining setup

- Standard verification: `npm.cmd run check` — types၊ tests၊ duplicate audit၊ builds နှင့် ES5 legacy bundle syntax စစ်ဆေးမှု။
- Persistent-header batch အပြီး `npm.cmd run check` အောင်မြင်ခဲ့သည်။ Test ဖိုင် ၄ ခုမှ tests ၁၉ ခု အောင်မြင်ပြီး duplicate audit တွင် clone မတွေ့ခဲ့ပါ။ Public routes `/`၊ `/about`၊ `/blog`၊ `/portfolio` နှင့် `/contact` သည် local dev server မှ HTTP 200 ပြန်ပေးသည်။
- Browser automation host မရရှိသေးသဖြင့် browser screenshot/layout QA နှင့် iPhone 7 စက်အစစ် QA မပြီးသေးပါ။
- Supabase migration ကို live database တွင် မပြေးရသေးပါ။ Vercel/Render account environment values နှင့် live deployment setup ကျန်သေးသည်။ GitHub source publication သည် live website deployment နှင့် မတူပါ။
- Artwork captions နှင့် blog prose သည် sample descriptions ဖြစ်ပြီး artist အတည်ပြုချက် လိုသေးသည်။ Social profile URL များနှင့် email delivery provider ကို မသတ်မှတ်ရသေးပါ။
