# Tự Tu Luyện — mod tự chơi cho Vạn Kiếp Tu Tiên

## Cài (một lần)
1. Cấu hình → Mods → gỡ bản `tu_tu_luyen` cài từ tệp (nếu có).
2. Cài mod → dán link rồi bấm **Cài**:
   `https://raw.githubusercontent.com/HaoDH/auto-vankieptutien/main/tu_tu_luyen.zip`
3. Bật mod, tải lại trang, bấm **Bắt đầu** trên bảng Tự Tu Luyện.

## Cập nhật
Cấu hình → Mods → bấm vào Tự Tu Luyện → **Kiểm bản mới**, rồi tải lại trang.

## Phát hành bản mới
Sửa `main.js`, tăng `version` trong `main.js` và `mod.yaml`, chạy `sh build.sh`, commit và push.

## AI quyết mọi lựa chọn
"Hỏi AI khi khó" và "AI quyết mọi lựa chọn" bật sẵn từ 1.46.5, cùng "Tự vào tông môn" và "Tự học": AI chọn phương án trong sự kiện, chọn tông môn (hoặc khuyên chưa vào), và chọn việc làm tiếp theo. AI chỉ được chọn trong các phương án an toàn; việc gấp (đột phá, chữa thương), đánh trận và đốt thọ vẫn theo luật của auto.

## Vào tông môn theo lịch tuyển đồ
Từ 1.41.1 auto tự chấm từng tông sắp tuyển: tốc độ ngồi trong tông nhân với bộ công pháp Tàng Kinh Các xếp được trên kinh mạch của chính nhân vật, trừ điểm năm phải chờ, rồi thi thử trên bản sao. Không phân biệt chính, ma, tà (từ 1.42). Điểm sát nhau (dưới 6%) mới hỏi AI. Xuất thân đã ở sẵn trong tông thì giữ nguyên, auto không tự rời tông.

Vào được từ Phàm Nhân đến Kết Đan. Auto đọc lịch đại hội của từng tông, chọn đợt còn kịp đường (tông hợp nhất, hoặc để AI chọn), trong lúc đợi vẫn đi làm sự kiện nếu đi và về kịp, sát ngày thì bế quan từng năm hoặc ngồi đợi và chạy thử để chọn cửa thi. Bảng hiện dòng nhắc "Tuyển đồ: ...".

## Vùng ưu tiên theo thọ
Bảng hiện đang ở vùng nào. Tỉ số = số năm thọ còn lại / số năm cần để đầy tu vi (tính theo nhịp tu thật từ lúc vào cảnh giới, không chậm hơn ngồi chay).
- Xanh (từ 1,5): săn đủ đan để đạt phẩm cao nhất.
- Vàng (1,15 đến 1,5): chỉ lấy đan nâng phẩm ở phiên đấu giá gần (đi không quá 3 năm).
- Đỏ (dưới 1,15, hoặc thọ còn dưới 30 năm): đủ chắc thành là đột phá, phẩm nào cũng được; bỏ chuyến đi xa; tìm và dùng đan tăng thọ.
- Cam: tỉ số thấp nhưng mới ở Sơ kỳ / Trung kỳ và còn hơn 100 năm: dồn việc tăng tốc, chưa hạ phẩm.

Từ 1.41 số năm cần được cộng đủ mọi tầng còn lại, trừ phần ải mở được bằng tâm chướng. Tỉ số càng thấp thì số năm được làm việc ngoài giữa hai lần bế quan càng ít. Ngồi luôn về nơi nhanh nhất, không ngồi tạm ở trấn.

## Đan tu luyện
Đủ tiền thì tìm mua đan tăng tốc bế quan đúng cảnh giới (Bồi Nguyên, Tinh Nguyên…); có trong túi thì tích vào ô bế quan và ngồi 10 năm. Phần tích ô này chưa thử trong game thật.

## Tông môn, hộ pháp, màn lạ
- Đã vào tông thì theo hạn vắng mặt của game, về sơn môn trước khi bị xóa tên. Từ 1.43 việc này đứng trên mọi việc khác: bị xóa tên rồi thì tông đó không bao giờ nhận lại.
- Được gọi hộ pháp: chỉ đi khi tới kịp, đường an toàn, không bị thương; bật AI thì AI quyết đi hay bỏ.
- Gặp màn auto chưa biết: AI chọn trong các nút an toàn (không đột phá, đánh, bán, mua, rời tông...), tối đa 5 lần mỗi lượt mở.
- Quyết định của AI được lưu (300 cái gần nhất) và xuất cùng dữ liệu học.

## Ngự linh
Con đang tùy thân: cân việc tấn giai, nâng huyết mạch (AI quyết nếu bật). Không tự thả hay nuốt con nào. Mua trứng cổ và tấn giai chưa gặp dịp thử trọn vẹn trong game.

Từ 1.42, auto làm thẳng qua game thay vì bấm giao diện: có trứng là ấp, con mạnh hơn thì thay con đang theo, chỗ ngự lực còn lại cho thú và cổ trùng (khi kinh mạch có tâm pháp mở loại đó), mỗi năm cho ăn đồ rẻ trong túi. Con không có nhánh tiến hóa thì tấn giai tại chỗ, chỉ tốn linh thạch. Tấn giai và mua trứng xét theo giá thật, không còn chờ đủ 1.200 linh thạch.

## Góp kinh nghiệm cho người khác
1. Bấm "Xuất dữ liệu học" trong khung auto.
2. Gửi file cho chủ repo, hoặc tự chạy `node gop.js file.json` rồi tăng version và `sh build.sh`.

Người cài bản mới sẽ có sẵn mẫu học và các lựa chọn đã đóng gói, dùng được cả khi không có key AI. Phần đóng gói chỉ chứa con số và mã băm, không có key, mô tả nhân vật hay lời văn của game.

## Phẩm đột phá
- Chỉ xung kích khi đầy tu vi và đã phá bình cảnh (chưa tròn thì mất 30% tỉ lệ và tụt một bậc phẩm), trừ khi sắp hết thọ.
- Phẩm phụ thuộc tháng xung kích: auto thử trước trên bản sao rồi đi một vòng cho tới tháng ra phẩm cao nhất.
- Lộ trình tính theo linh căn: Thiên / Biến dị viên mãn là có cửa Hoàn Mỹ, các loại khác cần đan nâng phẩm.

## Sức đánh
- Tự bật dùng đan và phù trong trận khó.
- Từ Trúc Cơ: tự chọn, mua (hoặc đặt) một pháp khí làm bản mệnh, luyện rồi nuôi dần (khắc văn, nâng phẩm). Việc này đốt thọ, auto chỉ dùng phần thọ dư. Tắt bằng `nuoiBanMenh: false` trong CFG.
- Từ Kết Đan: thấy dị hỏa trong tầm thì chạy thử từng cách lấy, chỉ đi khi có cách an toàn. Phần này chưa lấy được thật lần nào trong game.

## Vẽ phù bán
Chỉ làm khi đang thiếu tiền cho một món cụ thể và số năm bỏ ra ít hơn số năm món đó tiết kiệm được. Mua nguyên liệu ở trấn, vẽ ở tông hoặc động phủ, bán ở trấn (tối đa một chuyến sau mỗi lần bế quan). Lãi tính trước theo tỉ lệ thành và giá tiệm trả. Phù đánh được thì giữ lại 5 lá. Tắt bằng `vePhuBan: false` trong CFG.

## Bình cảnh
Ở ải, tu vi chỉ thấm 1/10. Có đan / yêu tài đúng cảnh giới thì dùng; chưa có thì tìm mua, săn con rơi món đó (chỉ khi chắc thắng) và làm sự kiện. Chỉ ngồi chay khi còn không quá 3 năm là vỡ ải, hoặc không còn việc nào khác.

## Tâm chướng
Kẹt ải đủ lâu thì nhân vật sinh tâm chướng, mỗi cảnh giới một lần. Auto đọc loại chướng và tìm cách giải (tha địch, nhận thua, sang nước mới, tới sự kiện game gợi ý). Giải được thì bình cảnh tự mở, khỏi ngồi mài.

## Đạo lữ
Từ Trúc Cơ, auto tìm người hợp ở các trấn gần: bắt chuyện, tặng quà, luận đạo (cách vượt mốc hảo cảm 40), kết bằng hữu, tỏ lòng rồi kết đạo lữ để cùng bế quan. Chỉ đi thăm giữa hai lần bế quan và có trần thời gian riêng. Kết đạo lữ xong thì đón về đúng động phủ đang ngồi, vì tốc độ ×1,5 chỉ có khi ở cùng chỗ. Đang ở tông Phật thì kết đạo lữ là phạm giới, mất 30 điểm tội (giảm dần mỗi năm 1), auto chờ tội cũ gần sạch mới cưới. "Song tu một năm" ở tông Phật cũng bị tội nên auto bỏ; bế quan cùng nhau thì không sao. Người quen đủ 50 hảo cảm đứng ngay đó thì kết bằng hữu; gặp trận boss dự báo thua mà có bạn thì thắng, auto gọi họ tới (phần gọi bạn chưa gặp trong game thật). Tắt bằng `daoLu: false` trong CFG.

## Khảo hạch thăng bậc
Đánh thử thấy thua thì auto thử xếp kinh mạch để đánh, rồi thử từng pháp khí bán quanh đó bằng chính trận thi. Có món đủ thắng thì mua hoặc gom tiền; không có thì lo tu vi trước, chừng 12 năm sau tính lại.

## Môn quy và xét án
Mỗi lỗi cộng tội trạng; từ 10 trở lên là bị gọi ra xét án, càng cao hình phạt càng nặng, từ 70 là trục xuất. Tội giảm dần theo năm, lên Kết Đan và Nguyên Anh thì giảm chậm hơn nhiều, còn **đang treo án thì không giảm**. Vì vậy auto chạy thử phiên xét trên bản sao và đi dự sớm nếu kết quả tốt: biện bạch thành công thì giảm nửa tội, không tốn gì. Chỉ chuộc bằng cống hiến khi tội từ 45 hoặc xét án dự báo xấu.

Auto trừ điểm nặng những lựa chọn sinh tội, làm mất bậc hay mất tông, đổi nhiệm vụ truy nã không hợp khi còn lượt miễn phí, và không tự rời tông. Bảng hiện dòng "Môn quy: …" khi đang có tội. Chưa tự làm: nhiệm vụ giao đơn ở Bảo khố.

### Nội quy theo từng nhóm tông
Auto không phân biệt chính, ma, tà: tông nào hợp nhất thì vào, vào rồi thì theo luật tông đó. Lúc nhập tông, nhật ký ghi nội quy riêng của tông.

| Nhóm | Điều cấm riêng | Auto làm gì |
|---|---|---|
| Mọi tông | hại đồng môn (rất nặng), bỏ nhiệm vụ, trốn xét án, giao du yêu tộc thù địch, trộm đồ của tông | không chọn nhánh hại đồng môn, lo nhiệm vụ trước hạn, về xét án sớm |
| Chính đạo, trung lập | giết oan, cướp, lộ tà công, thải bổ | không đặt tà công lên kinh mạch: lộ ma khí trong tông chính là bị đuổi ngay, không qua xét án |
| Phái Phật (chính) | thêm: kết đạo lữ, song tu | chỉ kết duyên khi tội trong tông còn thấp |
| Đại tông phái Kiếm | thêm: thải bổ phạt nặng hơn | không thải bổ |
| Ma đạo | tha kẻ địch, bỏ chạy khi đang làm việc cho tông, bỏ chạy trước tu sĩ chính đạo | không mặc định tha mạng nữa |
| Tà phái | tha kẻ biết mặt, làm lộ hành tung | như trên; tà công chỉ dùng trong chừng mực ít lộ ma khí |

Thắng trận xong, auto chạy thử từng cách xử trí rồi chọn cách ít hại nhất theo luật của tông đang theo.

Kẻ **chủ động chặn giết** (phục kích, sát thủ, truy sát, báo thù, cướp đường) thì kết liễu luôn, ở tông nào cũng vậy. Hai ngoại lệ: giết hắn sẽ rước về người báo thù hoặc thế lực mạnh hơn mình, hoặc phạm môn quy của tông đang theo.

## Bí cảnh (từ 1.43)
Auto chơi thử **trọn chuyến** trên bản sao (đi vùng nào, đánh ai, lúc nào ra) rồi mới quyết định. Chỉ vào khi thấy lời và thương thế tăng không quá một bậc, sau đó đi đúng lối đã thử.
- **Bí cảnh của tông:** mở vài năm mỗi kỳ, không tốn đường. Auto tự đấu trận tranh suất nếu cần.
- **Bí cảnh trên bản đồ:** canh lịch mở cửa của các nơi trong vòng 2 năm đường; lời phải hơn số năm đi lại.
- Không bao giờ chọn "ngồi chờ kỳ sau" (mất cả chục năm), không rủ kết minh vì phải chia đôi đồ.
- Chưa làm: đại bí cảnh Triều Khư, cử đội đi thay (cần bậc Chân truyền).

## Tu vi đầy mà chưa đột phá được (từ 1.44)
- Chỉ tính đan có nơi bán thật, không chờ món cả vùng không ai bán. Linh thạch dồn vào công pháp cộng tỉ lệ đột phá đúng cảnh giới, rồi mới tới tiền mượn linh mạch. Đủ cả thì xung kích ngay.
- Chờ phẩm cao có hạn, tính từ lúc tu vi đầy: 30 năm đầu chỉ nhận Thượng trở lên, tới 60 năm nhận Trung, sau đó phẩm nào cũng lên. Thọ sắp cạn thì bỏ hạn chờ.
- Lúc này không mua đan tu vi, công pháp tăng tốc độ tu hay tiêu cống hiến vào việc khác.

## Đơn của tông (từ 1.44)
- Bảo khố ra đơn mỗi ba năm, một đơn được khoảng 170 tới 540 cống hiến cùng ngần ấy công tích. Auto đọc đơn kỳ này và kỳ sau, mua sẵn ở tiệm gần rồi về giao.
- Thi lên Chân truyền mà thua thì dò các chiêu ở Bảo khố, Tàng Kinh Các và tiệm gần bằng chính trận thi; đủ món thắng mới mua.

## Túi đồ (từ 1.45)
- Còn 8 ô trở xuống thì tìm mua túi, nhẫn trữ vật rộng hơn (không quá ba phần mười linh thạch), có là đeo ngay. Loại tiệm không bày thì thử đặt hàng.
- Bán món hết dùng: đan phá ải, đan đột phá của cảnh giới đã qua, túi và dụng cụ kém món đang đeo, phương đã học, nguyên liệu không có công thức nào dùng. Còn 6 ô trở xuống thì bỏ thêm đan chữa thương nhẹ bị trùng, trận bàn kém.
- Xem vốn của từng tiệm trong tầm rồi mới đi bán, vì tiệm nhỏ nhanh hết tiền. Bán xong túi vẫn đầy thì vứt món hết dùng rẻ nhất.
- Không đụng tới: món đang khóa, đồ đang đeo, đan còn dùng được, hàng của đơn tông và bốn vũ khí mạnh nhất.

## Trận tụ linh và thời gian bế quan (từ 1.46)
- Trận tụ linh cho linh khí lúc bế quan thêm một bậc khi phẩm trận hợp cảnh giới, phẩm thấp hơn thì kém dần, thấp hơn từ ba phẩm là vô dụng. Auto ưu tiên đặt ở động phủ của mình (dùng mãi, góp sẵn quỹ nuôi trận), không có động phủ mới bày lúc ngồi (ngồi một lần là vỡ). Tiệm không bày thì đặt hàng, tiệm nhận tới phẩm 5.
- Từ Hóa Thần hộp bế quan không còn mốc 5, 10 năm: auto kéo thanh thời gian theo hạn lấy hàng, hạn sư môn, năm đủ đầy tu vi, và mỗi lượt không quá 20 tới 60 năm.

## Chỉ số nền (từ 1.46)
Ngộ tính tăng thẳng tốc độ tu (10 điểm chừng 6%) nên được tính nặng nhất. Auto uống thử trên bản sao để biết viên kế còn được bao nhiêu (dược kháng), rồi mua, đặt hàng đan và chọn lối đi trong sự kiện có tăng chỉ số. Đan đổi màu ô kinh mạch thì bỏ qua.

## Người thân và đạo lữ (từ 1.46)
Họ hay chết vì đột phá hỏng hoặc hết thọ. Auto tặng đan đột phá đúng cảnh giới kế (người nhận giữ viên tốt nhất tới lần xung kích), đan kéo thọ khi còn ít năm, đan tu vi và pháp khí dư. Món mình còn cần thì không đem tặng; túi không có thì mua trong giới hạn túi tiền.

## Ô Tình trạng (từ 1.46)
Đọc thư triệu giữ núi, thư việc tông và "sư môn đã mất". Việc nào cũng chơi thử trên bản sao trước, không qua được thì không nhận.

## Việc tiện ích, trùng kết, ôn dưỡng (từ 1.46.1)
- Ngoài sự kiện, auto chơi thử cả việc tiện ích: trấn địa mạch, khai đàn giảng đạo, ban phúc, đứng tên bảo lãnh, trấn tà, đọc sách ở thư viện, xin quẻ, thăm bạn cũ. Từ Kết Đan, việc ngoài lợi cao được làm trước khi về bế quan, trong hạn mức năm ngoài của cảnh giới.
- Trùng kết: viên mãn, đầy tu vi mà phẩm chưa Hoàn Mỹ thì chơi thử phá đi kết lại. Chỉ làm khi chắc lên phẩm, không tẩu hỏa, và thọ còn đủ để tu lại cả cảnh giới rồi đột phá tiếp.
- Ôn dưỡng: có linh vật ôn dưỡng đúng cảnh giới mà phẩm Hạ hoặc Trung thì dùng, tối đa lên Thượng.

## Dạy con, tĩnh thất, lò rèn, Vô Nhai Uyên (từ 1.46.2)
- Con cái và đồ đệ: truyền công pháp dư, gửi con vào tông. Người thân nguy kịch thì gửi đan trị thương; người không có linh căn thì không tặng đồ tu luyện.
- Chưa có động phủ thì so chỗ ngồi chay với tĩnh thất thuê, hơn rõ và rẻ mới thuê. Túi còn dưới 10 ô thì đem tới lò rèn nâng.
- Vô Nhai Uyên (mở sau 250 năm): hạ thủ quan mỗi bốn tầng được điểm luân hồi. Auto đánh thử cả chặng trên bản sao, chỉ xuống tới thủ quan chắc qua rồi trồi lên.
- Hóa Thần là đỉnh hiện nay của game. Tu vi đầy hoặc thọ còn dưới 70 năm thì auto đổi kinh mạch sang bộ để đánh, mua thêm pháp khí nếu xuống sâu hơn. Trùng kết ở đỉnh chỉ làm khi tính ra điểm đời cao hơn.

## Điểm luân hồi, dị bảo, thi nghề (từ 1.46.3)
- Khi chấm lựa chọn, auto tính cả điểm luân hồi: chuyện xưa mới 3 điểm, dị bảo mới vào Bảo lục 5 điểm, thành tựu chưa có theo điểm của nó. Ở Hóa Thần phần này nặng nhất vì ngồi trăm năm chỉ thêm vài điểm. Không tính tiếng xấu và cách chết.
- Dị bảo nằm cố định ở 17 nơi. Auto ghé một lần để bắt đầu tính năm chờ, rồi vài năm lại đi thử trên bản sao, nơi nào chắc hiện mới tới.
- Thi nghề ở phường thị bằng linh thạch: thử từng lối, chắc đỗ mới thi.
- Bản thử cho thế giới trôi một nhịp sau mỗi bước như game thật, nên đoán đúng hơn việc tới nơi sự kiện còn hay hết.

## Hoạt động nuôi dưỡng (từ 1.46)
- Dưỡng hỏa: mua mồi cùng hệ với dị hỏa, đốt khi hỏa độc thấp.
- Bản mệnh pháp bảo: nền thấp thì đổi món phẩm cao hơn khi đủ cảnh giới và linh thạch (kết bản mệnh mới tốn thọ).
- Ngự linh: đủ liệu thì tấn giai, chọn ngộ chiêu. Cổ trùng: đổi tâm pháp trung ở Tàng Kinh Các rồi đổi trứng bằng cống hiến.

## Đột phá khó (từ 1.46)
Số gieo của lần xung kích có thể rất cao. Auto đặt mua đan, công pháp đột phá; khi chơi thử thấy trượt mà không chết và số kế dễ hơn hẳn thì chủ động trượt một lần (mất 20% tu vi, bị trừ tỉ lệ). Mốc đã báo đủ tỉ lệ thì xung kích ngay, không hoãn để chữa tâm ma.

## Cơ hội hiếm (từ 1.44)
- Đại bí cảnh Triều Khư, cử đội đi thay (từ Chân truyền, chỉ khi đội trội hẳn), dị bảo (từ Nguyên Anh), giao việc nhờ, nhập thế đời phàm khi kẹt ải đỉnh. Việc nào thử trước được thì chơi thử trên bản sao rồi mới làm.

## Kinh mạch, ý cảnh, chữa sẹo (từ 1.43)
Lượt mở ô kinh mạch được dùng ngay khi có. Từ Nguyên Anh tự chọn ý cảnh chính và nhánh theo kết quả trận tâm ma thử. Sẹo đột phá và hỏa độc được chữa trước khi xung kích nếu mua được đan. Nhập thế đời phàm chưa làm.

## Chơi thử sự kiện tới cuối
Mỗi sự kiện trong tầm đi, gồm cả thế cục, được chơi thử hết các nhánh trên bản sao, tính cả trận đánh bên trong. Auto chỉ đi khi tổng lợi đáng với thời gian và không mất mạng, rồi tính lại lúc sự kiện mở ra vì kẻ địch có thể khác. Chỉ đi giữa các lần bế quan.

## Sổ thời gian
Bảng hiện phần trăm số năm đã dùng ở cảnh giới này cho từng nhóm việc. Nút Xuất dữ liệu học kèm sổ này và nhật ký.

## Lưu ý
- Còn đang thử: kế hoạch đấu giá tự động chưa chạy thật trong game.
- Chưa tự câu cá, nên Ao linh ngư chỉ được dùng khi túi đã có cá.
- Tự vào tông môn (bật sẵn, tắt được trên bảng): khi còn Phàm Nhân hoặc Luyện Khí, lấy tông mod Trợ Lý xếp đầu trong 8 năm đường, hoặc tông bạn ghi tên. Vào rồi thì tự lĩnh bổng lộc, xin thăng bậc khi đủ, làm điện nhiệm vụ, đổi công pháp lộ trình cần ở Tàng Kinh Các, bế quan trên linh mạch.
- Trong tông: bái sư khi chưa có thầy, dự đại bỉ khi dự báo thắng, đổi đan và đan phương đang cần ở Bảo khố, Đan phòng.
- Hỏi AI khi khó (từ 1.46.5 bật sẵn, chưa có key thì không gọi AI và không tốn tiền): nhập DeepSeek API key trên bảng. Chỉ hỏi khi hai phương án sát điểm hoặc không chạy thử được, AI chỉ chọn trong các phương án an toàn; bảng hiện số lần gọi, token và tiền ước tính. Key lưu trong trình duyệt ở trang game, mod khác có thể đọc được: dùng key riêng, nạp ít tiền.
- Tự học (bật sẵn): một mạng neural nhỏ học từ kết quả thật sau mỗi lựa chọn và từ ý AI. Chỉ tự quyết khi có ít nhất 300 mẫu và đoán trùng AI từ 70% trong các câu hỏi mới gần đây; thỉnh thoảng vẫn hỏi AI để đối chiếu. Dữ liệu giữ qua các kiếp, nút Xuất dữ liệu học để lưu ra file.
- Nên sao lưu save trước khi để mod tự chạy.

## Quỹ thời gian
Từ Luyện Khí trở lên, mỗi lần lên tầng auto so số năm thọ còn lại với số năm tu tối thiểu tới Đại viên mãn (chưa tính thời gian kẹt bình cảnh).
- **Kịp**: không xung kích sớm ở Hậu kỳ, chờ Đại viên mãn để có tỉ lệ và phẩm tốt hơn.
- **Không kịp**: chuyển vùng đỏ, ưu tiên đan/quả kéo thọ; xung kích sớm chỉ khi tỉ lệ vượt mức cần.

Đồ kéo thọ và nguyên liệu luyện ra chúng không bị bán như đồ dư.

## Không dừng giữa chừng
- Từ 1.46.4: hết việc ở một nơi thì auto tự nạp lại bộ nhớ và phân tích lại, vẫn không có thì sang nơi gần nhất, rồi mới dừng.
- Sinh ở vùng nguy hiểm, mọi nơi quanh đó đều là tử địa nên không bế quan được: auto tìm cả bản đồ rồi đi tới nơi gần ngồi được.
- Từ 1.46.5: thọ còn lại chỉ vừa đủ ngồi tới viên mãn thì bỏ hết sự kiện, chỉ ngồi tu, uống đan, tìm đồ tăng thọ và đột phá. Có đan phá ải đúng lúc kẹt thì uống ngay. Bế quan dừng đúng kỳ tông giao việc để khỏi bị ghi tội.
- Từ 1.46.5: tới Kết Đan, khi nghèo thì mang công pháp, pháp khí nhặt được mà không dùng (kể cả bản trùng) đi bán. Vẫn giữ món đang xếp, bốn vũ khí mạnh nhất và món đột phá.
- Từ 1.46.5: thọ đã vơi mà tỉ lệ hiện tại vượt số đã gieo (chắc đậu) thì đột phá ngay, không chờ đầy tu vi hay phá bình cảnh. Cố ý trượt để đổi số gieo tối đa hai lần mỗi tiểu cảnh giới, chỉ khi số kế qua được.
- Từ 1.49.0: lên Kết Đan là tính ngay còn thiếu bao nhiêu tỉ lệ để lên Nguyên Anh và bộ đan đột phá rẻ nhất lấp đủ, rồi săn lấy tiền, đặt hàng, đi lấy. Không bộ nào đủ thì không phí tiền. Bảng mốc cho biết chưa đủ thì không mở bảng đột phá lặp lại mỗi vài năm.
- Từ 1.49.1: một chuyến săn yêu chỉ hiện một dòng trên bảng (săn mấy con, loài nào, để làm gì). Từng trận vẫn ghi đủ trong console.
- Từ 1.49.2: về tông giao đơn mà bảo khố chưa mở thì hẹn một năm, không đi đi về về. Tu vi đã đầy ở Đại viên mãn mà chưa phá được ải thì việc khác đứng trước bế quan.
- Từ 1.48.0: vừa lên Hậu kỳ hoặc Đại viên mãn mà tỉ lệ đã vượt số cần thì đột phá luôn (Luyện Khí, Kết Đan; Trúc Cơ thì khi thọ còn dưới 45%). Số cần cao quá tầm thì chơi thử trọn từng lần trượt trên bản sao (tính cả sẹo, di chứng, tâm ma tăng thêm); thấy sau khi trượt vượt được số mới, trượt không chết, thì cố ý trượt ngay lúc tu vi còn gần không. Việc làm tại chỗ, không tốn năm nào, được làm trước khi bế quan.
- Từ 1.48.0: trận tâm ma lên Nguyên Anh được đánh thử theo đúng cách đánh thật (có uống đan, dùng phù trong túi). Chưa chắc thắng thì tự chọn, mua bộ đan hồi máu, cao giáp, phù che thân lợi nhất ở tiệm gần. Từ Trúc Cơ, săn được nhiều tu vi mỗi năm hơn ngồi thì săn tiếp.
- Từ 1.47.0: tâm ma trừ thẳng vào tỉ lệ đột phá (mỗi điểm 1%), nên từ 3 điểm trở lên auto tự tìm, mua và uống trà, hương, đan an thần, mỗi loại vài viên vì uống lại sẽ nhờn. Trúc Cơ, Kết Đan thiếu tiền mua đan phá ải thì đi săn con rơi đồ đắt (đánh thử trước) rồi bán. Ở Kết Đan đi săn còn được nhiều tu vi mỗi năm hơn ngồi. Kẹt bình cảnh thì tìm và mua đan phá ải trước khi ngồi tiếp, không tiêu tiền vào món khác.
- Từ 1.46.6: bốn ô "Tự vào tông môn", "Hỏi AI khi khó", "AI quyết mọi lựa chọn", "Tự học" luôn bật mỗi lần mở game; bỏ tick chỉ có hiệu lực tới khi tải lại trang.
- Từ 1.46.5: ở Luyện Khí và Trúc Cơ, lịch luyện sắp cạn thì đi săn đích danh loài yêu thú chắc thắng (đánh thử trước trên bản sao, mỗi chỗ tối đa 3 con) cho đủ vài năm ngồi rồi mới về bế quan; mỗi lần bế quan dừng quanh lúc cạn lịch luyện. Kẹt bình cảnh cũng vậy, và lúc thọ sắp cạn vẫn đi tra, mua đan phá ải. Đang ở đại hội tuyển đồ đã mở thì xin nhập tông trước mọi việc thường.
- Từ 1.46.5: đi vì việc gì thì tới nơi làm việc đó trước; một chuyến lặp hai lần chưa xong thì bỏ 30 năm. Đại hội tuyển đồ thi thử thấy trượt thì không đi.
- Phàm nhân ưu tiên lên Luyện Khí sớm nhất: Luyện Khí không chấm phẩm, thọ từ 70 lên 120. Đủ chỗ thì ngồi ngay, đại hội tuyển đồ chỉ dự khi cách dưới nửa năm.
Khi hết việc, gặp màn lạ, trận dự báo khó thắng hay sự kiện chỉ còn lựa chọn liều, auto để AI chọn (cần bật "AI quyết mọi lựa chọn"), không tự rời tông. Chỉ đốt thọ (huyết độn) khi dự báo đánh là chết và không còn lối thoát nào khác. Lựa chọn từng dẫn vào trận thua được nhớ lại để né. Đấu giá quá giá trần thì bỏ lô. Auto chỉ dừng khi kiếp kết thúc, game báo lỗi, hoặc không còn cách nào đi tiếp.

## Tránh lặp sai lầm (từ 1.25)

- **Mốc đột phá:** số cần vượt của mỗi ải gieo sẵn từ đầu kiếp. Auto đọc số đó từ lõi game, tính tỉ lệ gom được (không đốt thọ) rồi chọn Hậu kỳ hay Đại viên mãn.
- **Nhịp tu:** tu luyện là chính. Ngồi 5 năm ở động phủ; việc ngoài thường 1 năm, hái thuốc kiếm tiền mua đan tối đa 2,5 năm (`viecNgoai`). Cạn lịch luyện vẫn được nửa tốc độ.
- **Tra tiệm:** quét hàng, giá, lệ phí của mọi tiệm trong tầm ngay trong auto.
- **Giám sát:** 10 năm tiến dưới 60% mức ngồi chay thì ghi lý do và chuyển sang chỉ tu 10 năm.
- **Sổ bài học:** giữ 12 bài gần nhất, gửi 5 bài cuối cho AI mỗi lần hỏi.

- **Công pháp (1.26):** tự quét tiệm và Tàng Kinh Các, xếp thử từng món trên bản sao, mua món tăng tốc độ tu nhiều nhất rồi tự xếp kinh mạch.
- **Sự kiện, ổ thuốc (1.26):** chạy thử sự kiện trong tầm trên bản sao, chỉ đi khi có lời và an toàn.

- **Trận tâm ma (1.27):** từ Kết Đan trở lên, đánh thử nguyên trận trên bản sao trước khi xung kích. Dự báo thua thì không bấm: xếp lại kinh mạch để đánh, mua thêm món còn thiếu, hoặc chờ tới năm thắng được.

- **Tự học (1.28):** học từ đáp án thật (chạy thử từng lựa chọn trên bản sao, đo kết quả từng loại việc), không chép theo AI nữa. Lựa chọn rõ ràng hơn hẳn và loại việc đã đo đủ 5 lần thì tự quyết, chỉ hỏi AI khi còn phân vân.

- **Động phủ và linh điền (1.30):** tự thử khai phủ trên bản sao ở mọi nơi đã biết, chọn nơi ngồi nhanh nhất, mỗi cảnh giới tìm lại. Thu và gieo linh điền mỗi lần về ngồi.
- **Bộ công pháp đột phá (1.30):** tính riêng bộ dồn tỉ lệ (game cho tối đa +20%), chỉ đổi sang ngay trước khi xung kích. Còn hụt thì để dành linh thạch mua thêm.
- **Hóa Thần (1.30):** chờ Đại viên mãn, ngồi tới khi ngộ đạo rồi mới xung kích.
- **Luyện đan kéo thọ (1.35):** thi lên bậc nghề đan khi đủ kinh nghiệm, đổi đan phương tăng thọ bằng cống hiến, mua nguyên liệu và mượn lò trong tông để luyện.
- **Bảng thu nhỏ (1.34):** bấm dấu – để thu bảng thành icon tròn, kéo được tới chỗ khác; bấm icon để mở lại. Trên điện thoại mặc định là icon. Chấm xanh: đang chạy, xám: đang dừng.
- **Cúng dần, thoát thân rẻ (1.33):** để dành linh dược cúng mỗi năm một kỳ đổi công pháp đột phá; gặp trận chắc thua thì ném linh dược trước, linh thạch sau.
- **Lên Chân truyền (1.32):** ở lại tông trấn thủ, thỉnh giáo và trò chuyện với sư phụ tới khi đủ công tích và được tiến cử.
- **Tông môn (1.31):** chuộc tội trước khi bị xét án, tự khai khi bị xét, làm nhiệm vụ tông giao trong sơn môn.
- **Sư phụ, cống hiến, ngự linh (1.31):** bái thầy cho tỉ lệ đột phá cao nhất (thầy là hộ pháp), cúng linh dược dư vào Bảo khố lấy cống hiến đổi công pháp, chăm linh thú, kiếm thêm trứng khi tâm pháp cho phép.
- **Ngự linh (1.30):** gom nguyên liệu và tấn giai con đang theo khi có từ 2.500 linh thạch. Trận tâm ma game không cho ngự linh vào.

Các phép tính trên tự viết, gọi thẳng lõi game. Mod Trợ Lý (Minhndt3, Shgphuoc) là nguồn tham khảo ý tưởng; auto chỉ còn hỏi nó khi xếp hạng tông và tìm phiên đấu giá.
