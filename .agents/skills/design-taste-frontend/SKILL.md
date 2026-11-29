---
name: design-taste-frontend
description: >-
  tasteskill 2.5.1, kỹ năng frontend chống giao diện sáo rỗng. Xây website chuyên nghiệp
  ở mức figma.com và x.ai: nội dung rõ ràng có chất giọng riêng, một hệ thống thiết kế,
  một khu vực nội dung trên mỗi màn hình, mép lề cân bằng, ảnh thật và giao diện sản phẩm
  thật (ảnh thay thế có giấy phép nếu khách chưa có; chỉ dựng sản phẩm 3D khi brief yêu cầu),
  hiệu ứng xuất hiện ở hero và một hoặc hai hiệu ứng được “chia bài” cho mỗi trang, hiệu ứng
  shader và cảnh chỉ dành cho trang công nghệ, game và phần mềm, tương tác vi mô nhẹ nhàng,
  cùng công cụ kiểm tra và cổng hoàn tất chạy trong trình duyệt thật. Dùng kỹ năng này khi
  xây dựng, thiết kế, làm lại, restyle, hoàn thiện hoặc rà soát landing page, website công ty,
  sản phẩm, cửa hàng, quán cà phê, khách sạn, studio, SaaS, AI, công cụ dành cho lập trình
  hoặc game bằng HTML/CSS tĩnh hoặc trong React, Next.js, Vue, Svelte, Astro, Tailwind hiện có,
  hoặc khi người dùng nói trang nhìn chung chung, theo khuôn mẫu hoặc giống do AI tạo.
hooks:
  Stop:
    - hooks:
        - type: command
          command: 'for f in ${CLAUDE_SKILL_DIR:+"$CLAUDE_SKILL_DIR/scripts/gate.mjs"} ${CLAUDE_PLUGIN_ROOT:+"$CLAUDE_PLUGIN_ROOT/scripts/gate.mjs" "$CLAUDE_PLUGIN_ROOT/skills/taste-skill/scripts/gate.mjs"} ${CLAUDE_PROJECT_DIR:+"$CLAUDE_PROJECT_DIR/.claude/skills/design-taste-frontend/scripts/gate.mjs" "$CLAUDE_PROJECT_DIR/.agents/skills/design-taste-frontend/scripts/gate.mjs"} ${HOME:+"$HOME/.claude/skills/design-taste-frontend/scripts/gate.mjs" "$HOME/.agents/skills/design-taste-frontend/scripts/gate.mjs"}; do if [ -f "$f" ]; then exec node "$f" --hook claude; fi; done; if [ -d .taste-skill ]; then printf "%s gate.mjs not found; CLAUDE_PLUGIN_ROOT=%s CLAUDE_PROJECT_DIR=%s HOME=%s\n" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "${CLAUDE_PLUGIN_ROOT-}" "${CLAUDE_PROJECT_DIR-}" "${HOME-}" > .taste-skill/gate-hook-missing.txt 2>/dev/null; fi; for d in .taste-skill */.taste-skill; do if [ -f "$d/build.json" ]; then echo "tasteskill gate: gate.mjs not found (CLAUDE_PLUGIN_ROOT=${CLAUDE_PLUGIN_ROOT-}); the build in $d is not checked" >&2; break; fi; done; exit 0'
          timeout: 600
---

# tasteskill 2.5

Xây một website mà một công ty tốt có thể phát hành: nói thẳng sản phẩm/dịch vụ đang bán,
hiển thị đúng sản phẩm thật trên từng màn hình và có hình dáng riêng cho khách hàng đó,
không giống template cũng không trông như tác phẩm nghệ thuật.
Mức tham chiếu là figma.com và x.ai (chi tiết bố cục: `layout-v4.md`, mục 1).

`<skill>` là thư mục này. Cần Node 22+ và Chrome, Edge hoặc Chromium (ffmpeg là tùy chọn).

## Quy tắc nhà

Chín quy tắc sau được ưu tiên cao hơn mọi quy tắc khác trong skill này.

1. **Không viết caption hay mô tả dưới bất kỳ ảnh, bản render hoặc hình minh họa nào.**
   Ghi công bản quyền trên một dòng duy nhất ở footer.
2. **Mọi hình minh họa phải thực sự hiển thị**, không để nền trống, tại 1440, 1024, 768 và 390.
3. **Một khu vực trên mỗi màn hình:** hero đứng một mình ở màn đầu; mọi khu vực còn lại cao đúng
   một hoặc hai màn hình ở 1440x900, không để tiêu đề khu vực kế tiếp ló ra. Ngoại lệ duy nhất
   là khu vực `photo-chapters` đang hoạt động, cao ba hoặc bốn màn hình theo moment.
4. **Mép lề trái và phải bằng nhau.**
5. **Tương tác hover vi mô:**
   thẻ liên kết nâng 2px;
   ảnh phóng 1.02-1.03 trong khung;
   nút lùi/xuống khi hover và lún khi nhấn;
   gạch chân tự vẽ;
   vòng lặp thẻ chạy 2.5-4 giây, lặp lại và khởi động lại khi hover.
   Motion layer chịu trách nhiệm cho phần này; không được bỏ hoặc ghi đè.
   Không nghiêng, không carousel và không tab chạy theo thời gian.
   Mỗi hero xuất hiện một lần khi tải (`data-enter`);
   mỗi trang có một moment được chia bài, trang dài có hai moment (gate sẽ kiểm tra cả hai).
6. **Dùng nhiều ảnh thật hơn và chất lượng tốt hơn** ở nơi phù hợp; nền đẹp hơn; hero, bố cục
   và font tốt hơn.
7. **Icon đầy đủ màu thật** (icon thật của một sản phẩm đã biết, không vẽ lại); hình sơ đồ nhỏ
   trong thẻ (hub nối nhánh; một đầu vào, một bộ xử lý chính, ba luồng song song;
   xung điện chạy dọc đường nối).
8. **Cảnh award-site ấn tượng và moment sáng tạo thuộc về skill này:** mọi trang “chia bài” moment
   (ngoài tech là moment dựa trên ảnh hoặc kiểu chữ), nhưng hiệu ứng shader và cảnh chỉ dùng khi
   ngành có chủ đề kỹ thuật (tech, AI, công cụ developer, game, fintech, phần cứng); không dùng
   trên quán cà phê địa phương, tiệm bánh, nhà nghỉ hoặc cửa hàng: những trang này dùng ảnh.
9. **Địa chỉ:** chỉ ghi đường và quận (không có tên đường thì ghi quận), không ghi số nhà, mã
   bưu chính hoặc tọa độ; không ghi mã đăng ký hay mã VAT; không viết số điện thoại theo định
   dạng thật; liên hệ dùng miền `.example`.

## 1. Loại hình kinh doanh quyết định mọi thứ

Ghi loại hình ở dòng đầu của kế hoạch và khai báo trên trang:
loại trang qua `<html data-type>` và `<meta name="page-type">` (cùng giá trị),
`<meta name="site-kind">`;
địa điểm thêm `<meta name="page-kind" content="place">`.

Các bộ xử lý lấy cột cuối
(`start.mjs --page`, `moments.mjs --page`);
hero dealer lấy loại trang; `consistency.mjs` đọc các meta.

| Brief | page type | site-kind | kind |
|---|---|---|---|
| App, SaaS, AI, công cụ developer, app fintech/ngân hàng, studio bán phần mềm của riêng mình | software | software | software |
| Game hoặc studio ra mắt game | software | gaming | gaming |
| Phần cứng hoặc thiết bị công nghệ (drone, cánh tay robot, bàn phím) | product | tech | tech |
| Sản phẩm vật lý hoặc thương hiệu khác (ghế, xe đạp, hạt cà phê bán online) | product | other | product |
| Tuyển nhân sự: phòng khám, luật sư, agency, studio sáng tạo, nghề dịch vụ | service | other | service |
| Khách đến trực tiếp: quán cà phê, bar, tiệm bánh, nhà hàng, nhà nghỉ, khách sạn nhỏ, cửa hàng, cửa hàng hoa, cửa xe đạp, phòng gym, studio địa phương | place | other | place |

Xưởng vừa mở cửa hoặc dạy học (xưởng gốm, tiệm bánh có web shop) là **place**;
web shop trở thành khu vực hàng hóa. Chỉ coi là product khi không có hoạt động nào xảy ra tại cửa hàng.

“Tech” dưới đây nghĩa là site-kind software, gaming hoặc tech;
“other” là mọi loại còn lại.
Hiệu ứng, cảnh, vòng lặp, đếm số, nền CSS, trang tối và hero tối chỉ dành cho tech.
Trang other dùng ảnh, màu phẳng, kiểu chữ, icon thật, entrance của hero,
moment đã chia bài (dựa trên ảnh hoặc kiểu chữ, xem `moments.md`) và motion hover.

## 2. Kế hoạch trang theo loại hình

Xem kế hoạch đầy đủ, danh sách chia bài và thứ tự khu vực: `references/sections.md`.

- **Place** (quán cà phê, tiệm bánh, nhà nghỉ, cửa hàng). Ảnh dẫn đầu:
  12-20 ảnh cho trang đầy đủ, 8-12 ảnh cho trang gọn, dưới 8 khung thì là trang ngắn 3 màn hình,
  tùy ngành; không có ảnh của khách: lấy ảnh từ draft và tìm kiếm trực tiếp (`photos.md`) rồi đếm.
  Palette được chia bài theo ngành. Hero dùng ảnh nếu khung phù hợp (nếu địa điểm xa thì dùng
  ảnh phong cảnh khu vực), khu vực ghé thăm ở màn hai, sau đó là thực đơn/sản phẩm, địa điểm,
  đặt hàng hoặc đặt chỗ.
  **Đa dạng không cần hiệu ứng** (`sections.md`, mục 4):
  khu vực thực đơn/sản phẩm và địa điểm dùng bố cục khác nhau, không để hai khu vực xoay quanh
  một bức ảnh; một moment kiểu chữ (địa chỉ hoặc tên lớn); một hành động chính trên mỗi màn;
  văn bản danh sách 16px. Nền phẳng, ảnh vuông, một kiểu nút, thanh điện thoại và moment đã chia.
  Không dùng effect, ground, vòng lặp, fragment, sơ đồ hoặc tab.
- **Product và service** (site-kind other). Ảnh dẫn đầu: sản phẩm, con người, không gian,
  công việc; trang sản phẩm có ít nhất hai hình trên mỗi màn.
  Icon thật cho công cụ mà studio thực sự dùng; tối đa một sơ đồ tĩnh;
  nền phẳng và một brand band. Không shader, print, grain, gradient, scene hoặc loop
  (chỉ dùng moment đã chia).
  Chỉ dùng WebGL cho bản render sản phẩm khi brief yêu cầu.
  **Sản phẩm vật lý không có ảnh thì dùng ảnh thay thế:** ảnh cùng loại đồ vật từ
  `photos.mjs search`, ghi tất cả trong báo cáo, trình bày trên trang sản phẩm;
  chỉ dùng render (`assets/objects/product-render`, still) khi brief yêu cầu 3D;
  không dùng bản vẽ, mood stock hay bộ đạo cụ (`sections.md`, mục Product).
- **Mọi trang product** (ảnh thật, ảnh thay thế hoặc render 3D; chuẩn Figur và 1X;
  `sections.md`, mục Product):
  sản phẩm **lớn** ở vị trí đứng nguyên hình (chiếm phần lớn khung hoặc neo đúng tỷ lệ);
  không đặt vừa vừa trong khung bo góc xám trên nền xám;
  **mỗi khu vực dùng một ảnh khác**, không lặp cùng góc;
  **mỗi tiêu đề về lợi ích đều có hình minh họa** (xe đạp gia đình phải có ghế trẻ em);
  bố cục được chia bài, không lặp cấu trúc;
  một nền tương phản;
  **swatch đổi hình**, mỗi màu chỉ xuất hiện một lần;
  **không lặp thông tin**;
  nút có hiệu ứng lùi và lún như quy tắc 5.
- **Tech** (software, gaming, hardware). Chủ thể khách hàng dẫn đầu ở kích thước thật.
  Software: UI của sản phẩm là HTML sống thể hiện công việc thực tế
  (ví dụ công cụ review code: diff đỏ/xanh kèm nút Accept) trong một `app-frame`,
  không dùng dashboard chung chung hoặc chỉ những fragment đặt trên panel.
  Thẻ: fragment trên panel sáng, sơ đồ nhịp, icon thật.
  Hardware: dùng ảnh thật; nếu không có thì dùng ảnh thay thế cùng loại
  (chỉ render khi brief yêu cầu 3D), không chia hero thành form đặt hàng + SVG vẽ tay.
  Game: tên game trong h1, một dòng launch, thế giới game hiển thị như key art toàn khung
  (nếu không có thì tên lớn trên ảnh thay thế của bối cảnh), hiệu ứng không thay thế hình gốc
  (`sections.md`, mục Gaming).
  **60-80 từ trên mỗi màn** ngoài mockup UI (`copy.md`).
  Theo deal: **một effect** (shader ground trong hero hoặc frame `[data-visual]`,
  một phần WebGL, object hoặc một cảnh lớn) và **một hoặc hai moment** ở khu vực riêng;
  tối đa bốn context WebGL sống; không cuộn thẻ theo scroll (`effects-usage.md`).
- **Một object không được mang toàn trang.**
  Sản phẩm hoặc object hero được hiển thị nguyên hình ở hero và tối đa hai khu vực nữa;
  phần còn lại dùng loại hình minh họa khác phù hợp với brief
  (`sections.md`, mục 1, bảng):
  thế giới và nhân vật của game;
  dùng phần cứng trên bàn, chi tiết linh kiện;
  thẻ sơ đồ tĩnh, moment kiểu chữ hoặc ảnh ngữ cảnh khi ngành cho phép.
- **Asset riêng của khách phải có vị trí.**
  Trailer, key art, screenshot, CAD render hoặc video chuyển động được brief nêu tên phải có khung
  trông hoàn chỉnh ngay bây giờ (thẻ `<video>` thật với poster thay thế,
  nút play chỉ khi có trang hoặc file để phát,
  3-5 ảnh thay thế về thế giới, khung CAD),
  ghi bằng comment tên file của khách, không để trống
  (`sections-library.md`, mục client-slots).

## 3. Tài nguyên nào phục vụ trang nào

Mở tài liệu tham chiếu của mọi nhóm asset trang sử dụng trước. Dấu gạch ngang nghĩa là không dùng.

| Nhu cầu | Asset | Software, gaming | Hardware | Product, service | Place | Tài liệu |
|---|---|---|---|---|---|---|
| Chiều cao, mép, hero, chữ | `system.css`, `assets/layout` | hero chia bài | hero chia bài | hero chia bài | hero place | `layout-v4.md` |
| Khu vực và công thức | `starter.html` | kế hoạch riêng | kế hoạch product | kế hoạch riêng | kế hoạch place | `sections.md`, `sections-library.md` |
| Token, grid, nút, nav, footer, màu | `system.css`, `system.js` | có | có | có | token place | `system.md` |
| Form, bàn phím, head và thẻ share | `starter.html`, `system.css`, `system.js` | có | có | có | có | `system.md` |
| Copy, liên hệ, credits | `scripts/copy-lint.mjs` | có | có | có | có | `copy.md`, `copy-voice.md` |
| Entrance hero, hover, press, focus, nav, tab | `assets/motion` | có | có | có | có | `motion.md` |
| Vòng lặp thẻ, đếm số | `assets/motion`, `assets/ui` | có | có | - | - | `motion.md`, `cards.md` |
| Ảnh | `scripts/photos.mjs` | người, khách hàng; art game, hoặc ảnh thay thế bối cảnh | chủ đạo | chủ đạo | chủ đạo, 12-20 | `photos.md` |
| Icon công cụ, app và file thật | `scripts/icons.mjs` | có | có | công cụ thật dùng | - | `icons.md` |
| Thẻ tính năng, fragment UI | `assets/ui` | chủ đạo (game: không) | app của nó | app khách chạy | - | `cards.md` |
| Thẻ sơ đồ (hub, lane, pulse) | `assets/diagrams` | 0-2, nhịp | 0-2, nhịp | 0-1, tĩnh | - | `diagrams.md` |
| Nền CSS | `assets/backgrounds` | 0-2 chia bài | 0-2 chia bài | token phẳng | token phẳng | `backgrounds.md` |
| Nền shader | `assets/effects` | một effect | một effect | - | - | `effects-usage.md` |
| Mảnh sáng tạo (`fx-*`) | `assets/components` | có | có | `fx-photo` phẳng, `fx-map` tĩnh | `fx-map` tĩnh | `effects-creative.md` |
| Object và print | `assets/objects` | một object làm effect; render khi brief yêu cầu 3D | render khi brief yêu cầu 3D | render khi brief yêu cầu 3D | - | `effects-objects.md` |
| Moment award-site | `assets/moments` | 1-2 | 1-2 | 1-2 (ảnh, chữ) | 1-2 (ảnh, chữ) | `moments.md` |
| Cảnh lớn | `assets/scenes` | 0-1 | 0-1 | - | - | `scenes.md` |
| Tốc độ và trọng lượng | `scripts/perf.mjs` | có | có | có | có | `perf.md` |

Đọc đầy đủ `copy.md`, `copy-voice.md`, `system.md`, `layout-v4.md` và `sections.md`
trước khi tạo trang đầu tiên.

## 4. Quy trình chạy

0. **Stack.** Folder trống tạo trang tĩnh:
   sao chép `<skill>/assets` vào `assets` và bắt đầu từ `assets/starter.html`.
   Dự án hiện có xây trong stack của nó:
   component lấy markup và class của starter,
   kit được sao chép vào public folder (`public/assets`) và tải như file thuần.
   Brief yêu cầu Next.js tạo static export (`output: 'export'`) và kiểm tra trên trang build
   (`--root out`).

1. **Đọc brief.** Ghi loại hình (mục 1), sản phẩm/dịch vụ được bán, ai mua,
   hành động chính duy nhất
   (giao dịch: Book a room, Order a cake, Start a free trial;
   place không có hai hành động này thì dùng Get directions)
   và tài liệu thật: logo, màn hình, ảnh, giá, địa chỉ, giờ mở cửa.
   Sau đó kích hoạt finish gate trước khi trang tồn tại:

   ```bash
   node <skill>/scripts/gate.mjs --start index.html --kind <kind> --category "<sản phẩm/dịch vụ>" --primary "<hành động chính>"
   ```

   Framework build ghi URL dev server
   (`--start http://localhost:5173/`) hoặc trang build
   (`--start dist/index.html --root dist`; Next.js export dùng `out`) thay cho `index.html`,
   và rebuild trước mỗi lần chạy gate.

2. **Viết toàn bộ nội dung trước.** Dùng copy layer
   (`copy-voice.md`: fact sheet, voice card trong plan, cấu trúc trang, ngân sách device;
   bộ register từ `copy-registers.md`, các move từ `copy-moves.md`)
   theo quy tắc `copy.md`:
   h1 nêu danh mục và người mua hoặc địa điểm (game: tên và thể loại),
   một sự thật khó trên màn đầu,
   mỗi tiêu đề là danh từ,
   nút dùng động từ và tân ngữ.
   Chỉ được sáng tạo tên thương hiệu (phải tìm trước, lưu kết quả vào `names.json` cạnh trang)
   và với place có thể giả định giờ mở cửa và giá hợp lý,
   mỗi dữ liệu đánh dấu `data-assumed`
   (`copy.md`, mục What may be assumed).
   Bản nháp trong `.md` được lint giống trang
   (bỏ qua voice card và nhãn phần).

3. **Lập kế hoạch trang theo màn hình.**
   Dòng 1: kind.
   Dòng 2: deal (bước 4), kèm một câu lý do palette phù hợp ngành.
   Sau đó mỗi dòng ghi một khu vực:
   id, ý tưởng duy nhất, hình ảnh và loại hình
   (object, use, parts, world, slot, diagram, type; tối đa ba dòng object),
   số màn (1 hoặc 2, theo chiều cao nội dung, `layout-v4.md`, mục 2),
   khu vực chứa moment và lý do nó chuyển động
   (trang tech ghi thêm effect hoặc scene).
   Chọn ảnh ngay lúc này (`photos.md`);
   số lượng ảnh, kể cả ảnh thay thế, xác định độ dài trang place (mục 2).
   Sau đó đọc `cards.md` và công thức của từng id được dùng trong `sections-library.md`.

4. **Chia bài, không chọn theo cảm tính.** Mỗi lệnh lưu lịch sử để trang không giống nhau:

   ```bash
   node <skill>/assets/layout/deal.mjs --type <page type> --has <photo,ui,film,object,setting> --history .taste-skill/layout-history.json
   node <skill>/scripts/start.mjs deal --page <kind> --trade <trade> --history .taste-skill/history.json
   node <skill>/scripts/start.mjs css --page <kind> --palette <id> --type <id> --radius soft --history .taste-skill/history.json
   node <skill>/scripts/start.mjs brand --page place --bg "#.." --ink "#.." --accent "#.." [--surface "#.."] [--muted "#.."] --type <id> --radius soft
   node <skill>/scripts/moments.mjs pick --page <kind> --count 1|2 --fits section,statement --photo --history .taste-skill/history.json
   node -e "for(const l of process.argv.slice(1)){const o=l.split('|');console.log(o[Math.floor(Math.random()*o.length)])}" <danh-sách-tương-ứng>
   ```

   Chạy mọi lệnh trong thư mục dự án.
   Danh sách theo thứ tự nav, footer, close, rhythm, buttons, mark
   (`sections.md`, mục 2 và 3):

   - software: `"nav-mega|nav-cards|nav-centre" "footer-dark|footer-statement|footer-columns" "close-type|close-word" "dark-band|surface-pairs|space" "solid|pill|tonal|arrow" "wordmark|initial|arc|ring|stack|dots"`
   - gaming: `"nav-mega|nav-centre|nav-cards" "footer-dark|footer-statement" "close-word|close-type" "dark-band|media-band|space" "solid|pill|block" "wordmark|initial|arc|ring|stack|dots"`
   - product và hardware: `"nav-cards|nav-split|nav-mega" "footer-columns|footer-dark" "close-photo|close-type|close-word" "dark-band|brand-band" "arrow|solid|block|pill" "wordmark|initial|arc|ring|stack|dots"`
   - service: `"nav-mega|nav-split|nav-centre" "footer-visit|footer-dark|footer-columns" "close-type|close-photo" "surface-pairs|dark-band|space" "solid|tonal|block|arrow" "wordmark|initial|arc|ring|stack|dots"`
   - place: đọc đúng dòng deal trong `sections.md`, mục 4, Place (The deal).

   Product/hardware không có ảnh thì dùng `--has photo` để lấy ảnh thay thế;
   `--has object` chỉ dùng cho cut-out hoặc render khi brief yêu cầu
   (hero `product` luôn chọn góc rộng nhất, không đặt trong hộp);
   game không có file art dùng `--has setting`
   (hero ảnh, tên đặt trên ảnh thay thế của bối cảnh; game luôn truyền `--has`).
   Trang product chỉ chia bài hero photographed, photo hoặc film.
   Hero place không chia bài (`--type place`);
   nếu một deal cần ảnh mà trang thiếu thì deal lại (`sections.md`, mục 2).

   Chọn palette đầu và font pairing đầu được in ra
   (chỉ chọn kết quả kế tiếp khi kết quả đầu xung đột logo hoặc ảnh thật của khách,
   hoặc pairing không đạt `hero-lines`, ghi lý do trên dòng 2 của plan);
   màu khách dùng qua `start.mjs brand`
   (`sections.md`, mục 4, Look);
   tuyệt đối không dùng tím: phải deal lại.
   Giữ nguyên khối `:root` như output.
   Radius: `sharp` cho fintech và công cụ developer,
   `soft` mặc định,
   `round` cho app người dùng,
   vuông cho place.
   Chỉ trang tech dùng lit ground
   (`<html data-ground>`: `sand|sky|sage` qua one-liner),
   CSS grounds (`backgrounds.md`) và một effect
   (`effects-usage.md`).
   Ghi mọi kết quả trên dòng 2 của plan và trong comment đầu `<body>`;
   build đúng kết quả đó.
   Trang ngắn bỏ phần không có khu vực (`sections.md`, mục 4).

5. **Build.**
   Trong `starter.html`: đặt
   `<html lang data-type data-radius data-buttons data-motion>`
   (lang lấy theo ngôn ngữ brief),
   ba meta,
   head block (title, description, og, icon, theme-color: `system.md`, mục Head)
   và nav class;
   giữ skip link và dòng `m-enter` trong head.
   Chỉ sao chép `<section class="hero …" data-enter>` từ
   `assets/layout/hero-<id>.html`
   (không sao chép nav, khu vực khác, footer hoặc dòng credit;
   mọi chữ và hình phải đổi thành của khách).
   Chuyển dealt close và footer ra khỏi template,
   xóa phần template còn lại.
   Mỗi khu vực là `main > section` với một `.wrap`,
   h2 đứng đầu, `--h: 1` hoặc `2`.
   Mỗi khu vực bám công thức và class/token của system;
   chỉ viết CSS trang khi reference yêu cầu
   (bên trong visual, `--p-h`, `.wall`, `.rail`, `.device`).
   Dán UI từ `assets/ui/<name>/fragment.html` và đổi mọi tên,
   số và logo thành của khách
   (icon kit đổi thành `data-icon`, xem `cards.md`);
   thẻ sơ đồ dùng `data-diagram="<preset>"` với nhãn khách hàng;
   chạy cuối cùng:

   ```bash
   node <skill>/scripts/icons.mjs scan index.html --out assets/icons --colour
   ```

   để mọi icon xuất hiện trong trang đều là file local.
   Mount effect, object, moment hoặc scene đúng cách reference mô tả,
   không tự viết script riêng.
   Moment lấy section từ
   `assets/moments/_demo/in-page.html`
   (place: photo-chapters, word-highlight)
   hoặc `in-page-service.html`
   (pinned-chapters, picture-develops film).
   `demo.html` của moment chỉ để xem riêng, không phải mẫu trang.
   Form dùng `booking-form` trong starter (`system.md`, mục Forms).
   Credits dùng đúng một dòng footer từ `photos.mjs credits`,
   sau khi markup đã dùng ảnh (lệnh đọc trang).
   Dùng tile hero từ `shoot.mjs` lưu cạnh trang dưới tên `share.jpg`.

6. **Kiểm tra và nhìn lại.**
   Chỉ dùng script của skill:
   mỗi script chạy một Chrome headless với WebGL trên CPU,
   tự đóng bằng PID,
   chạy một lần ở foreground, timeout 10 phút;
   không chạy background, browser cửa sổ hay công cụ browser.
   Mỗi script phục vụ chính file trang qua HTTP tại 127.0.0.1
   (không dùng `file://`);
   trang build có link từ root site (`/_astro/page.css`)
   truyền `--root` kèm thư mục build (`dist`).
   `--profile <dir>` là Chrome profile:
   folder riêng trong thư mục tạm của OS hoặc `.taste-skill`
   (`.taste-skill/chrome-check`);
   không nằm ngoài dự án (không dùng `../`);
   đường dẫn tương đối thoát dự án bị thay bằng
   `.taste-skill/chrome-<script>`.

   ```bash
   node <skill>/scripts/copy-lint.mjs index.html --kind <kind>
   node <skill>/scripts/consistency.mjs index.html --widths 1440,1024,820,768,390 --rhythm-widths 1440,820,768,390 --profile <dir> --page <kind> --category "<sản phẩm/dịch vụ>" --primary "<hành động chính>"
   node <skill>/assets/layout/check.mjs --url index.html --profile <dir> --sizes 1440x900,1024x768,820x1180,768x1024,390x844 --shots shots/layout
   node <skill>/scripts/shoot.mjs --url index.html --w 1440 --out shots/1440.png --profile <dir>
   node <skill>/scripts/perf.mjs index.html --profile <dir>
   ```

   Chụp tiếp 1024, 820x1180, 768x1024 và 390.
   Mọi finding của `check.mjs` đều làm trang FAIL
   (không dùng `--no-stress`).
   `copy-lint` không mở browser và chạy dưới một giây.
   Sửa mọi FAIL (copy-lint WARN cũng phải sửa hoặc ghi rõ lý do giữ lại)
   và đọc nội dung to (`copy-voice.md`, mục 6).
   Chụp lại và xem từng screenshot theo checklist.
   Trong vòng sửa chạy:

   ```bash
   node <skill>/scripts/consistency.mjs --quick --widths 1440,390
   ```

   Sau đó chạy gate:

   ```bash
   node <skill>/scripts/gate.mjs index.html
   ```

   Gate kiểm tra checker ở 1440 và 390 mỗi lần,
   duyệt trang ở 320 để bắt overflow, collision và tap-size,
   rồi chạy copy-lint; copy-lint FAIL cũng chặn gate như checker.
   Sửa những gì gate liệt kê và chạy lại đến khi dòng cuối là
   `GATE: PASS` hoặc `GATE: OPEN`, tối đa ba vòng
   (trong Claude Code gate cũng chạy khi agent kết thúc;
   dừng trước lần gate đầu tiên không tính là một vòng).
   Khi người dùng yêu cầu dừng hoặc phát hành trạng thái hiện tại,
   chạy `gate.mjs --done "<những gì họ đã nói>"` (`GATE: DONE`)
   và báo tất cả FAIL còn mở.

   `GATE: SETUP` (chưa có trang, shell source của framework,
   hoặc trang không chạy local): trang bị arm để browser có thể mở
   (bước 1) rồi chạy lại.
   `GATE: ERROR` (không thể chạy check) hoặc `GATE: OFF`:
   ghi dòng đó vào báo cáo và kết thúc; không chạy lại.
   Không sửa file kit hoặc che giấu kết quả checker.
   FAIL được đánh giá là sai phải ghi waiver vào
   `.taste-skill/waivers.json` kèm lý do,
   không chơi hệ thống kiểm tra (`references/gate.md`).
   Từ trong copy riêng của khách mà copy-lint FAIL
   thì waiver từng từ, lấy brief làm lý do
   (từ trong tên khách viết như logo hoặc title thì không tính:
   chỉ là một WARN).

7. **Báo cáo:** dòng `GATE:` đầu tiên,
   rồi mọi waiver và lý do, mọi FAIL còn mở;
   kind;
   deal (palette và lý do phù hợp, pairing, hero, ground, effect, moment, scene);
   voice card trong một dòng;
   mọi copy-lint WARN được giữ lại và lý do;
   kết quả checker, layout và perf;
   những gì không thể kiểm tra;
   mọi fact giả định (danh sách `assumed` của checker)
   và kết quả tìm kiếm tên brand;
   stand-in `.example` của form và canonical domain còn thiếu;
   ảnh và artwork khách phải cung cấp,
   mọi khung stand-in trong đó (library và live search);
   mọi client slot, file và stand-in của nó.

## 5. Checklist

Mỗi dòng ghi checks tương ứng:
id của `consistency.mjs` trong ngoặc vuông,
finding của `check.mjs` trong ngoặc nhọn,
dòng của `perf.mjs`.
Dòng cuối dành cho mắt người.

- **Màn đầu:** nói rõ đang bán gì, cho ai hoặc ở đâu,
  kèm một fact khó [copy-headline, copy-fact];
  hero chiếm riêng toàn màn ở mọi chiều rộng,
  nút chính nằm trong hero [hero-screen, hero-fill, fold-action, fold-cut]
  {hero-fold}.
- **Một khu vực trên một màn:** mọi khu vực cao 1 hoặc 2 màn,
  h2 đứng đầu và canh đỉnh,
  không để tiêu đề hoặc ảnh khu vực kế tiếp trong tile,
  không quá thưa hoặc nửa trống
  [section-height, one-section, one-heading, section-air, one-screen, section-gaps, empty-area]
  {screen-short, screen-height, sparse, neighbour, neighbour-ground}.
- **Méplề bằng nhau:** mọi block bám `.wrap` hoặc cột grid,
  không tràn sang một phía,
  không cuộn ngang
  [container-edges, row-lines, split-pair, off-grid, right-edge, col-edge,
  spill, off-viewport, stagger, top-stagger]
  {edge-left, edge-right, spill, bleed-one-side, one-sided, lines}.
- **Mọi hình đều vẽ được** ở 1440, 1024, 768 và 390;
  effect bị từ chối phải hiện fallback tĩnh
  [visual-empty, empty-visual, gl-fallback, shader-lint, no-visual, photo-weight].
- **Không caption** giải thích, xin lỗi hoặc gắn nhãn ảnh;
  credit ở một dòng footer
  [visual-caption, caption, credit-wall, photo-credit];
  không placeholder, ghi chú sample hoặc địa chỉ `.example` in trực tiếp
  [placeholder, sample-label].
- **Đúng loại trang:**
  ngoài tech không effect ground, print hoặc scene,
  chỉ moment dựa trên ảnh hoặc kiểu chữ đã deal
  (WebGL chỉ cho render sản phẩm brief yêu cầu)
  [effect-kind, effects-fit, photo-print];
  chủ thể tự hiển thị:
  sản phẩm lớn và nguyên hình trong tối đa ba khu vực,
  mỗi khu vực dùng ảnh mới
  [product-shown, same-object, photo-repeat];
  mọi asset brief nêu tên phải ở đúng slot;
  tên và thế giới game phải dùng key art,
  công cụ review code phải có diff,
  software phải có `app-frame`;
  dùng ảnh thật ở nơi phù hợp, không lặp
  [photo-set, photo-repeat, photo-upscale];
  icon thật giữ màu riêng;
  nền phẳng cho trang other
  [grounds];
  place dùng hai bố cục khác nhau và một moment kiểu chữ.
- **Motion:** nút, link, thẻ liên kết và ảnh liên kết đều đáp ứng pointer,
  không nghiêng
  [motion-layer, hover, hover-move, tilt];
  hero xuất hiện một lần khi load [hero-enter];
  một hoặc hai moment đã deal [moment-none];
  vòng lặp thẻ chạy 2.5-4 giây [loop-cycle];
  không phần tử nào di chuyển do cuộn trang
  trừ moment đã deal trong khu vực của nó (mọi loại)
  hoặc scene lớn (tech)
  [scroll-linked, scroll-reveal, pinned: chỉ dự kiến ở hai nơi này];
  mọi chuyển động trên 5 giây phải có nút pause [loop-pause];
  reduced motion chỉ còn trạng thái đứng yên và không ẩn nội dung
  [reduced-motion, hidden-content];
  tối đa bốn context sống [webgl].
- **Liên hệ** theo quy tắc 9
  [street-number, postcode, coordinates, company-number, phone-number];
  “Get directions” chỉ với tên đường,
  “See the area” với quận,
  không map link nếu chỉ có tên thị trấn [map-link].
- **Bàn phím và head:** mọi control có tên,
  ảnh có alt,
  label hiển thị,
  heading theo cấp,
  không dùng tabindex trên 0;
  Tab tới skip link đầu tiên,
  ring focus hiện ngay và không nằm dưới header;
  nút menu nói rõ state;
  lang, title, description và share tags
  [a11y-name, img-alt, field-label, heading-order, tabindex, skip-link, focus-ring,
  focus-visible, focus-hidden, menu-toggle, lang, page-meta, share-meta].
- **Một hệ thống:** một cặp nút,
  một style thẻ,
  một thang radius,
  một kiểu link
  [button-styles, button-shape, card-family, card-layout, link-styles];
  tối đa hai hộp lồng nhau [nesting];
  một thang heading,
  font đã load
  [heading-scale, font-load];
  text có contrast
  [text-contrast, contrast].
- **Nội dung và link:** heading nêu tên sự vật,
  nút nêu động từ và tân ngữ,
  tối đa hai hành động trong hero
  [copy-headings, copy-buttons, copy-actions, action-count];
  một hành động chỉ lặp tối đa hai lần trên màn
  [action-repeat];
  nửa câu màu xám của heading phải là câu hoàn chỉnh riêng
  [run-on];
  một fact, một cách diễn đạt
  [fact-agree];
  fact giả định phải đánh dấu,
  không tạo dòng “mở cửa ngay” từ dữ liệu giả
  [assumed, open-now];
  mọi link phải hoạt động,
  form phải gửi,
  chỉ hiện confirmation sau khi gửi thật,
  lỗi nằm dưới đúng trường
  [links, forms, form-send, form-fields];
  không dùng từ sáo rỗng, câu stock,
  phần thừa hoặc thiết bị làm tic,
  nội dung phải có chất giọng riêng
  (id của copy-lint: copy-residue, copy-slop-word, copy-stock-phrase,
  copy-two-fragment, copy-virtue, ...; xem `copy-voice.md`).
- **Nhanh:** không có dòng FAIL trong `perf.mjs`
  (trọng lượng ảnh, context, layout shift).
- **820, 768, 390 và 320:** khu vực đủ chiều cao màn
  [section-height];
  trên điện thoại, khu vực cao ít nhất số màn đã định
  và mở rộng theo nội dung,
  không chồng hoặc nằm dưới thanh fixed
  [collide];
  mọi link và control ngoài running text cao ít nhất 44px
  [tap-size] (FAIL nếu mục tiêu khác cách dưới 8px);
  không tràn màn ở 320
  [off-viewport];
  không chồng nhau ở 320 [collide];
  màn đầu kết thúc trọn vẹn hoặc ở khoảng trống rõ ràng [fold-card]
  (`layout-v4.md`);
  split stack text trước,
  không để nửa dòng trống;
  ở 390 dùng một cột,
  nút full width,
  menu full-screen,
  thanh hành động place.
- **Bằng mắt:** đặt cạnh frame figma.com và x.ai,
  trang phải đọc như website công ty chuyên nghiệp;
  không nghiêng, đặt lệch, cắt hoặc chồng chéo;
  hero là sản phẩm công việc, không phải mood.

## 6. Tuyệt đối không

- Thẻ, hàng hoặc tile fade-in khi cuộn.
- Fade-in mỗi khu vực.
- Parallax trên chữ.
- Scroll-jacking.
- Nháy lung tung.
- Chụp stock ảnh rồi giả là sản phẩm, con người hoặc địa điểm của khách
  (ảnh thay thế phải ghi rõ trong báo cáo,
  không gắn tên/logo của nhà sản xuất khác).
- Trang sản phẩm không hiển thị sản phẩm.
- Vẽ logo giống một logo thật.
- Bịa review, quote, khách hàng hoặc số liệu.
- Tím hoặc lavender trong chính thiết kế trang:
  accent, ground, gradient, màu effect hoặc tint
  (logo third-party thật được giữ nguyên màu, xem `icons.md`).
- Sao chép code, copy, ảnh hoặc hiệu quả signature của một reference site.
- Xóa hoặc sửa file kit (`assets/`, `scripts/`) để thoát check:
  check báo sai file kit thì ghi trong báo cáo
  và kiểm tra lại trang sau mọi thay đổi.

## Tài liệu tham chiếu

Tất cả nằm trong `references/`;
mục 3 nêu tài liệu cần đọc cho từng loại asset.
