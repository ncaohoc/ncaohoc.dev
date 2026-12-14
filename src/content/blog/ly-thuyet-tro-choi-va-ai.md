---
title: "Ván cờ không ai điều khiển: soi AI bằng lý thuyết trò chơi"
description: Không cần âm mưu, chỉ cần động cơ trùng nhau. Dùng lý thuyết trò chơi để nhìn AI, nghề dev, kinh tế, bong bóng, bảo mật, crypto, địa chính trị và câu hỏi lớn nhất là thế giới sau AI sẽ cân bằng ra sao.
date: 2026-12-14
tags: [AI, lý thuyết trò chơi, kinh tế, nghề lập trình, suy nghĩ]
draft: true
---

Làm game lâu năm, mình sợ nhất một thứ: meta bị lệch.

Đó là khi trong game có một chiến thuật mạnh hơn hẳn phần còn lại. Ai cũng biết nó nhàm. Ai cũng chán phải gặp nó mỗi trận. Nhưng không ai dám bỏ nó, vì bỏ là thua. Thế là cả cộng đồng mắc kẹt trong một trạng thái mà không ai thích, nhưng cũng không ai tự mình thoát ra được.

<!-- TODO(tác giả): một ví dụ meta lệch thật trong game bạn từng làm hoặc từng chơi. -->

Trong lý thuyết trò chơi, trạng thái đó có tên: **cân bằng Nash**. Đó là điểm mà không người chơi nào có lợi nếu tự mình đổi nước đi, khi những người khác giữ nguyên. Cân bằng không có nghĩa là tốt. Nó chỉ có nghĩa là ổn định.

Trong game, khi meta lệch, đội phát triển ra một bản vá. Ngoài đời không có đội phát triển nào cả. Luật chơi do chính những người chơi viết, và họ viết theo lợi ích của mình.

Bài này dùng cách nhìn đó để soi cơn sốt AI. Mình không hỏi AI giỏi đến đâu. Mình hỏi một câu khác: **ai đang chơi, mỗi người muốn gì, và vì sao ai cũng thấy kết cục xấu mà vẫn phải đi nước đó?**

Một lưu ý trước khi bắt đầu: lý thuyết trò chơi cho phép đặt giả định về động cơ của người chơi. Phần lớn bài này là giả định như vậy. Mình không khẳng định có ai đứng sau sắp đặt. Mình chỉ muốn chỉ ra rằng không cần ai sắp đặt, mọi thứ vẫn có thể diễn ra như thể có.

## Ai thật sự cần AI thành công?

Hãy bắt đầu từ một câu hỏi có vẻ lạc đề: vì sao người trẻ không chịu sinh con?

Hàn Quốc năm 2023 có tỷ suất sinh khoảng 0,72 con mỗi phụ nữ, thấp nhất thế giới. Nhật, Ý, Tây Ban Nha, Trung Quốc đều đang đi cùng đường. Việt Nam cũng đã xuống dưới mức sinh thay thế.

Giờ nhìn sang hệ thống lương hưu. Ở hầu hết các nước, lương hưu chạy theo kiểu "người đang làm đóng, người đã nghỉ nhận". Thế hệ hôm nay nuôi thế hệ hôm qua, với lời hứa rằng thế hệ ngày mai sẽ nuôi lại mình.

Kinh tế học gọi đây là **mô hình thế hệ chồng lấn** (Samuelson, 1958). Dưới góc lý thuyết trò chơi, nó là một trò chơi giữa các thế hệ. Nó chỉ đứng vững khi mỗi thế hệ sau chịu chơi tiếp. Khi người trẻ không sinh con, hay né đóng bảo hiểm, họ đang "phản bội" trong trò chơi đó. Không phải vì họ xấu. Vì với họ, đó là nước đi hợp lý: nhà quá đắt, việc quá bấp bênh, lời hứa lương hưu quá xa.

Phía bên kia bàn cờ là thế hệ baby boomer. Họ nắm phần lớn tài sản. Họ đông, đi bầu đều đặn, và có tiếng nói lớn trong chính sách. Họ cần một thứ: dòng tiền để nuôi mình khi lực lượng lao động teo lại.

Có hai cách để có dòng tiền khi thiếu người làm. Một là nhập cư, thứ rất khó về chính trị. Hai là tăng năng suất cho mỗi người còn lại. AI là lời hứa lớn nhất về cách thứ hai.

Điều này không chỉ là suy đoán. Acemoglu và Restrepo (2022) cho thấy những nước già hoá nhanh như Hàn Quốc, Nhật, Đức đầu tư vào robot nhiều hơn hẳn các nước khác. Thiếu lao động thì vốn chạy vào tự động hoá. Và tiền tiết kiệm của thế hệ lớn tuổi nằm ở đâu? Trong quỹ hưu trí và quỹ đầu tư, những cổ đông lớn của chính các công ty đang đốt tiền cho AI.

Tức là tài sản của người già đang tài trợ cho thứ được kỳ vọng sẽ nuôi họ.

### Không cần âm mưu, chỉ cần động cơ trùng nhau

Nhìn từ xa, chuyện này giống một kế hoạch. Mình nghĩ không cần thế. Chỉ cần mỗi người chơi tự chọn nước đi tốt nhất cho mình:

- Chính phủ cần năng suất để giữ quỹ hưu không vỡ.
- Cử tri lớn tuổi muốn giữ quyền lợi đã có.
- Quỹ hưu trí cần lợi nhuận đủ cao để trả cho thành viên.
- Big Tech muốn giành vị thế độc quyền trong một thị trường mới.

Bốn động cơ khác nhau, cùng chỉ về một hướng: đổ tiền vào AI. Không ai cần ngồi lại với nhau. Kết quả vẫn giống như có người điều phối.

Cũng phải công bằng: Mỹ già hoá chậm hơn Nhật và châu Âu, nhờ nhập cư, mà lại dẫn đầu AI. Đồng tiền lớn nhất chảy vào AI là vốn tư nhân đi tìm lợi nhuận, không phải tiền chính phủ lo lương hưu. Nên già hoá không phải động cơ trực tiếp. Nó là lực đẩy nền: nó khiến chính phủ dễ dãi với AI, khiến quỹ hưu chịu rót tiền, khiến cả xã hội chấp nhận cược lớn. Cuộc đua giữa các công ty mới là cái chân ga.

### Vì sao AI bùng nổ bây giờ?

Mạng nơ-ron không phải thứ mới. Gradient descent, backpropagation, deep learning đều đã có từ lâu. Những mô hình hôm nay về bản chất vẫn là họ hàng của những gì người ta làm từ thời machine learning.

Phần mới có thật, nhưng ít hơn người ta tưởng. Kiến trúc Transformer ra đời năm 2017. Năm 2020, các nghiên cứu về quy luật mở rộng (scaling laws) cho thấy: cứ đổ thêm dữ liệu, phần cứng và điện, mô hình sẽ khôn lên khá đều đặn.

Nói cách khác, ý tưởng đã nằm sẵn trên bàn. Thứ thiếu là người chịu đốt tiền. Quy luật mở rộng cho họ lý do để đốt, và bài toán dân số cho họ lý do để không dừng.

### Vòng xoáy

Đến đây thì trò chơi tự cắn đuôi mình.

AI được đẩy lên để bù cho lớp lao động thiếu hụt. Nhưng AI thay thế việc làm, mà người bị thay trước lại là người trẻ. Người trẻ bấp bênh hơn thì càng ít sinh con. Càng ít sinh thì càng thiếu lao động. Càng thiếu lao động thì càng phải dựa vào AI.

<!-- TODO(hình): sơ đồ vòng xoáy AI, việc làm người trẻ, tỷ suất sinh, thiếu lao động -->

Trong lý thuyết trò chơi, đây là một **cân bằng bẫy**. Mỗi người chơi hành động hợp lý cho riêng mình, nhưng cả hệ thống tự đẩy nhau xuống. Không bên nào có lý do để tự thoát ra trước.

Đây là sợi chỉ xuyên suốt phần còn lại của bài. Mỗi bàn cờ bên dưới, từ nghề dev đến địa chính trị, đều là một góc của ván cờ giữa các thế hệ này.

## Bàn cờ nghề dev

### Chạy nhanh hơn để đứng yên

Khi AI mới ra, dev nào dùng sớm thì nhanh hơn đồng nghiệp. Đó là lợi thế thật. Nhưng lợi thế đó không giữ được. Khi ai cũng dùng, mặt bằng chung dâng lên, và kỳ vọng của công ty dâng theo.

Đây là một **cuộc đua vị thế** (positional arms race). Mỗi người bỏ thêm công sức chỉ để giữ nguyên chỗ đứng của mình. Kết quả chung: ai cũng làm nhiều hơn, không ai được nhiều hơn, và phần năng suất dư ra chảy về phía người thuê.

### Không ai muốn đào tạo junior

Một senior giỏi cần năm đến mười năm để thành hình. Phần lớn thời gian đó họ là junior, làm chậm, làm sai, cần người kèm.

Với từng công ty, nước đi hợp lý là: không tuyển junior nữa, để AI làm phần việc của họ, và khi cần senior thì đi tuyển từ công ty khác. Đó là bài toán **kẻ đi nhờ** (free-rider). Công ty đào tạo junior gánh chi phí, công ty khác hưởng thành quả bằng cách trả lương cao hơn một chút để kéo người.

Khi ai cũng chọn đi nhờ, ta có **bi kịch của mảnh đất chung**: một đến hai thế hệ nữa, sẽ không còn senior để mà tuyển.

Và đây là chỗ nó nối về trục thế hệ. Người trẻ không có bậc thang đầu tiên để bước lên thì không có thu nhập ổn định. Không có thu nhập ổn định thì không lập gia đình. Cắt junior không chỉ là chuyện của ngành phần mềm.

### Khi tín hiệu mất giá

Ngày xưa, một CV đẹp, một portfolio chỉn chu, một bài test về nhà làm tốt là **tín hiệu** có giá trị. Lý do là chúng tốn công. Người kém khó làm giả được.

Trong lý thuyết trò chơi, đây là **trò chơi tín hiệu** (Spence, 1973). Tín hiệu chỉ có giá trị khi nó đắt với người kém hơn là với người giỏi.

AI kéo chi phí của mọi tín hiệu đó về gần bằng không. Ai cũng có CV đẹp, ai cũng có portfolio, ai cũng giải được bài test về nhà. Nhà tuyển dụng không còn phân biệt được ai với ai. Thị trường rơi vào cảnh mà Akerlof gọi là **thị trường xe cũ**: khi người mua không phân biệt được xe tốt với xe dỏm, họ chỉ chịu trả giá của xe dỏm, và người có xe tốt rời chợ.

Đó là lý do đơn ứng tuyển tăng vọt mà tuyển dụng lại đóng băng. Công ty quay về những tín hiệu khó làm giả: người quen giới thiệu, sản phẩm thật đang chạy, phỏng vấn trực tiếp.

<!-- TODO(tác giả): quan sát của bạn về tuyển dụng ngành game và tech Việt Nam cuối 2026. -->

## Bàn cờ các lab và dòng tiền

### Lưỡng nan của những người đang đua

Các lab AI đang chơi một **thế lưỡng nan tù nhân** kinh điển. Nếu tất cả cùng đi chậm, cùng làm kỹ phần an toàn, cả ngành đều được lợi. Nhưng nếu mình đi chậm mà đối thủ không, mình mất thị trường, mất nhân tài, mất vốn. Nên ai cũng tăng tốc, dù ai cũng biết cùng tăng tốc là tệ hơn.

Có hai lớp nữa nằm trên cái nền đó:

- **Trò chơi cân não (chicken).** Hai chiếc xe lao vào nhau, ai bẻ lái trước là thua. Ở đây "bẻ lái" là dừng lại vì lý do an toàn. Một cách để thắng trò này là chứng minh mình sẽ không bẻ lái, ví dụ công bố mô hình open-weight, thứ không rút lại được, để ép đối thủ phải nhường.
- **Chiến tranh tiêu hao** (war of attrition). Các lab đốt hàng chục tỷ đô vào trung tâm dữ liệu và bán API dưới giá vốn. Mục tiêu không phải lời ngay. Mục tiêu là trụ lâu hơn đối thủ. Người thắng là người cạn tiền sau cùng.

<!-- TODO(hình): ma trận 2×2 thế lưỡng nan của các lab AI -->

### Bong bóng: ai cũng biết, không ai dừng

Keynes từng so thị trường chứng khoán với một **cuộc thi sắc đẹp** trên báo. Người chơi không cần chọn người đẹp nhất. Họ cần chọn người mà *người khác* nghĩ là đẹp nhất. Định giá các công ty AI bây giờ chạy theo đúng logic đó: không ai cần tin AI đáng giá như vậy, chỉ cần tin người khác sẽ trả giá cao hơn.

Còn các CEO? Họ đang ở trong một **quan hệ uỷ quyền** (principal-agent). Họ tiêu tiền của cổ đông chứ không phải tiền của mình. Nhìn vào phần thưởng của chính họ:

- Cược lớn vào AI, AI thắng: anh hùng.
- Cược lớn vào AI, AI thua cùng cả ngành: "ai cũng thế mà", vẫn giữ ghế.
- Không cược, AI thắng: mất ghế ngay.

Với cá nhân CEO, cược luôn là nước đi an toàn hơn. Rủi ro dồn về phía cổ đông, mà như đã nói, cổ đông lớn lại là quỹ hưu trí.

## Kinh tế vĩ mô: ngắn hạn và dài hạn

### Ngắn hạn: ai cũng cắt người

Với từng công ty, thay nhân viên bằng AI là hợp lý: chi phí giảm, lợi nhuận tăng, cổ phiếu lên. Nhưng nhân viên của công ty này là khách hàng của công ty kia. Khi tất cả cùng cắt người, tổng cầu teo lại, và chính các công ty đó bán được ít hơn.

Đây là **thất bại phối hợp**. Lựa chọn tốt nhất cho từng người không cộng lại thành lựa chọn tốt nhất cho tất cả. Ford từng trả lương cao để công nhân mua được xe của chính mình. Một công ty đơn lẻ bây giờ không có lý do gì để làm thế, vì công nhân của họ sẽ mua xe của hãng khác.

### Dài hạn: ai được chia bánh?

AI có thể làm chiếc bánh kinh tế to ra rất nhiều. Câu hỏi là ai được phần lớn hơn.

Lý thuyết trò chơi trả lời bằng **mặc cả Nash**: phần của mỗi bên phụ thuộc vào việc họ được gì nếu đàm phán đổ vỡ, gọi là phương án dự phòng. Ai có phương án dự phòng tốt hơn thì có quyền mặc cả cao hơn.

AI làm phương án dự phòng của người nắm vốn và compute mạnh lên: không thuê người thì vẫn có máy. Nó làm phương án dự phòng của người lao động yếu đi: không làm cho công ty này thì việc ở công ty khác cũng đang bị máy làm. Bánh to ra, nhưng phần chia lệch hẳn về vốn.

Và trong ván mặc cả này có một bên thứ ba thường bị quên: người đã nghỉ hưu, sống bằng thuế và bảo hiểm của người đang làm. Nếu phần lời của AI chảy về vốn mà không chảy qua tiền lương, quỹ hưu mất nguồn thu đúng lúc nó cần nhất. Đó lại là một vòng nữa của cái bẫy ở trên.

<!-- TODO(hình): bập bênh mặc cả giữa vốn, lao động và người hưởng lương hưu -->

## Tài sản nào sống sót qua AI?

Khi trí tuệ rẻ đi, thứ còn khan hiếm là những thứ không in thêm được và không sửa sổ được: đất, vàng, và theo mình, crypto.

### AI không nghĩ vượt được 51%

An ninh của một blockchain như Bitcoin là **an ninh kinh tế**, không phải an ninh trí tuệ. Muốn sửa sổ cái, kẻ tấn công phải kiểm soát hơn nửa sức đào (với Proof of Work) hoặc hơn nửa lượng coin đặt cọc (với Proof of Stake). Thứ đó mua bằng phần cứng, điện và tiền. Không suy luận ra được.

Một AI thông minh đến đâu cũng không có lối tắt. Kể cả khi kẻ xấu ghi đè được một phần mạng lưới, chừng nào chưa quá nửa thì mạng lưới vẫn khôi phục được. Bản thân Bitcoin là một sản phẩm của **thiết kế cơ chế**: luật chơi được viết sao cho gian lận đắt hơn trung thực.

Nói cho công bằng, có ba chỗ cần ghi nhận:

- Phi tập trung trên lý thuyết, nhưng tập trung hơn trên thực tế. Vài pool đào lớn nắm phần lớn sức đào Bitcoin, vài đơn vị staking nắm phần lớn stake của Ethereum. Những chuỗi nhỏ thì đã từng bị tấn công 51% thật, như Ethereum Classic năm 2020.
- Mối đe doạ cho tầng mật mã là máy tính lượng tử, không phải AI.
- AI đánh mạnh nhất vào phần rìa: ví, smart contract có lỗi, và con người.

### Lõi không thủng, người mới thủng

Nhìn lại các vụ mất tiền lớn trong lịch sử crypto, chưa vụ nào phá được bản thân blockchain. Thiệt hại đến từ những thứ bao quanh nó:

- **Con người và khoá bí mật.** Ronin năm 2022: một kỹ sư bị lừa bằng lời mời làm việc giả. Bybit năm 2025, khoảng 1,5 tỷ USD: máy của một developer bên cung cấp ví bị chiếm. Cả hai được cho là của nhóm Lazarus.
- **Lỗi code smart contract.** The DAO năm 2016, Poly Network, Wormhole.
- **Nghi vấn nội bộ hoặc quản trị yếu.** Mt. Gox, QuadrigaCX.

Thông tin về các vụ "AI phá bảo mật" hiện nay phần lớn cũng chỉ nghe từ một phía, thường là từ chính những bên bán giải pháp bảo mật. Nhưng có một điều đáng lo thật: AI làm giả con người cực rẻ, mà con người lại là mắt xích yếu nhất.

<!-- TODO(tác giả): nếu có, góc nhìn của bạn về GameFi / Play-to-Earn. -->

### Vậy sao không hack ngân hàng?

Câu hỏi hợp lý: nếu AI đủ mạnh để phá gốc internet, nó nên nhắm vào ngân hàng chứ, việc gì phải đụng tới crypto?

Đúng. Sổ cái ngân hàng là một cơ sở dữ liệu tập trung. Chiếm được quyền quản trị là sửa được số dư, chỉ cần một điểm thủng, không cần tới 51%. Ngân hàng cũng không hề miễn nhiễm: năm 2016, ngân hàng trung ương Bangladesh bị rút 81 triệu USD qua hệ thống SWIFT.

Người ta hay nói ngân hàng an toàn hơn vì có người cứu: phong toả được, hoàn tiền được, có toà án. Điều đó đúng khi chính hệ thống ngân hàng bị xâm nhập. Nhưng phần lớn các vụ mất tiền của người thường không đi qua cửa đó. Nạn nhân bị lừa đăng nhập vào trang giả, cài ứng dụng lạ, đọc mã OTP cho "nhân viên ngân hàng", hoặc tự tay chuyển khoản. Với ngân hàng, đó là giao dịch hợp lệ do chính chủ thực hiện. Tiền đi qua vài tài khoản trung gian trong vài phút, và rất ít khi quay về.

Ở Việt Nam, chuyện bị lừa chiếm tài khoản rồi ngân hàng không hỗ trợ lấy lại tiền không còn hiếm. Tấm lưới an toàn có thật, nhưng nó căng dưới hệ thống, không căng dưới người dùng.

| | Ngân hàng | Crypto |
|---|---|---|
| Điểm thủng của lõi | Một hệ thống trung tâm | Phải chiếm hơn nửa mạng lưới |
| Khi lõi bị xâm nhập | Phong toả, hoàn tiền, toà án | Không ai sửa được sổ |
| Khi người dùng bị lừa | Coi là giao dịch hợp lệ, khó đòi lại | Mất là mất |
| Ai gánh rủi ro | Hệ thống gánh, người dùng gánh phần bị lừa | Chính người giữ khoá |
| Khi AI phá được gốc internet | Thua trước | Lõi vẫn đứng |

Đây là đánh đổi cốt lõi: **bên thứ ba đáng tin vừa là điểm yếu duy nhất, vừa là lưới an toàn.** Nhưng lưới an toàn đó bảo vệ hệ thống nhiều hơn bảo vệ người dùng. Còn với người dùng thường, ngân hàng và crypto gặp nhau ở cùng một chỗ: mắt xích yếu nhất là con người.

### Ai bị nhắm tới

Kẻ tấn công thông minh không phá gốc internet. Họ không cần chiếm 51% mạng lưới, cũng không cần chọc thủng hệ thống lõi của ngân hàng. Họ đánh vào chỗ lời nhiều nhất trên mỗi đồng công sức.

Ai giữ nhiều tiền ngân hàng nhất và ít rành công nghệ nhất? Người lớn tuổi. Với kẻ lừa đảo, họ là mục tiêu dễ hơn crypto rất nhiều: tài sản lớn, ít cảnh giác với trang giả hay cuộc gọi giả, và khi mất tiền thì gần như không đòi lại được. AI đang làm rẻ đúng kiểu lừa đánh vào họ: giả giọng con cháu gọi điện xin tiền, giả mặt người quen qua video call, nhắn tin như thật với từng người một.

Trục thế hệ lại hiện ra. Người già có tài sản nhưng dễ bị lừa. Người trẻ rành công nghệ nhưng không có tài sản để mất.

### Người giàu không tạo ra crypto, họ nhận nuôi nó

Bitcoin ra đời năm 2009 từ một người hoặc nhóm ẩn danh trong giới cypherpunk, như một phản ứng với ngân hàng sau khủng hoảng 2008. Giới tài chính truyền thống từng chê nó suốt nhiều năm.

Rồi họ đổi ý. Từ khi ETF Bitcoin được duyệt năm 2024, BlackRock và các quỹ lớn đã vào cuộc. Lại là động cơ trùng nhau: ai nắm tài sản lớn cũng tự tìm đến một chỗ phòng hộ trước khi thế giới bị AI xáo trộn. Không cần ai lên kế hoạch. Người nắm vốn đã phòng hộ xong. Người trẻ thì không có gì để phòng hộ.

## Bàn cờ quốc gia

### Trò chơi hai tầng

Chính phủ không chơi một ván, mà chơi hai ván cùng lúc. Robert Putnam gọi đây là **trò chơi hai tầng**: một tầng đàm phán với nước ngoài, một tầng giữ lá phiếu và sự ổn định trong nước. Nước đi đẹp ở tầng này có thể là nước đi chết ở tầng kia.

Với AI, tầng trong nước chính là trục thế hệ ở trên. Cử tri lớn tuổi cần quỹ hưu được giữ. Cử tri trẻ cần việc làm. AI hứa giải bài toán thứ nhất bằng cách làm khó bài toán thứ hai.

### Mỹ và Trung Quốc: không ký được thoả thuận dừng

Giữa hai cường quốc, AI là một **thế lưỡng nan an ninh**: mỗi bên tăng sức mạnh để phòng thủ, nhưng bên kia nhìn thấy đó là đe doạ, và cũng tăng theo.

Thời chiến tranh lạnh, hai bên vẫn ký được hiệp ước hạt nhân. Lý do là đầu đạn và tên lửa đếm được, thanh sát được. AI thì không. GPU dễ giấu, mô hình là một file sao chép được, nghiên cứu nằm trong đầu người. Đây là **bài toán cam kết**: không ai tin lời hứa dừng của bên kia, vì không có cách nào kiểm chứng. Nên không ai dừng.

Lệnh cấm xuất khẩu chip là một nước đi trong ván này: không kiểm soát được mô hình thì kiểm soát phần cứng, thứ duy nhất còn đếm được.

### Cuộc đua xuống đáy về luật

Về luật lệ, các nước đang chơi **săn hươu** (stag hunt). Nếu tất cả cùng siết luật AI, cả thế giới an toàn hơn, như cùng nhau săn được con hươu lớn. Nhưng nếu mình siết mà nước khác thả, mình mất công ty, mất nhân tài, mất đầu tư, như đứng chờ hươu trong khi người khác đã đi bắt thỏ.

Khi không tin nhau, mỗi nước chọn bắt thỏ. Đó là **cuộc đua xuống đáy**: ai nới lỏng hơn thì hút được nhiều vốn hơn. Thuế AI và thu nhập cơ bản (UBI) mắc đúng bẫy này. Nước nào đánh thuế AI trước sẽ đẩy công ty AI sang nước khác.

### Nước nhỏ chọn nước đi nào

Một nước như Việt Nam không có cửa trong cuộc đua mô hình lớn nhất. Đó không phải chuyện tự ti. Đó là tính toán: cái giá vào bàn quá cao, và người thắng chỉ có một hai.

Nước đi hợp lý cho người chơi nhỏ thường là:

- **Đi nhờ có chọn lọc.** Dùng mô hình open-weight thay vì tự xây từ đầu.
- **Phòng hộ giữa các cực.** Không đặt hết vào một phía công nghệ.
- **Đánh vào chỗ người lớn không đánh.** Dữ liệu tiếng Việt, ứng dụng bản địa, kỹ sư hệ thống, năng lượng.

<!-- TODO(tác giả): theo bạn Việt Nam nên làm gì, và đâu là bẫy tốn tiền. -->

## Hậu AI: cân bằng nào thắng?

Lý thuyết trò chơi không hứa một kết cục duy nhất. Nhiều trò chơi có **nhiều điểm cân bằng**, và cái nào thành hiện thực phụ thuộc vào luật chơi. Công nghệ không quyết định. Người viết luật quyết định.

Mình thấy ba điểm cân bằng có thể xảy ra:

1. **Phong kiến số.** Vài công ty nắm compute, dữ liệu và mô hình. Phần lời của AI chảy về họ và cổ đông. Vòng xoáy thế hệ không bị cắt: người trẻ tiếp tục bấp bênh, tỷ suất sinh tiếp tục giảm, xã hội càng phụ thuộc vào máy.
2. **Hàng hoá hoá đa cực.** Mô hình open-weight đủ tốt khiến trí tuệ trở thành hàng hoá rẻ như điện. Không ai độc quyền được. Lợi thế quay về những thứ AI không làm được: tài sản thật, quan hệ thật, uy tín thật.
3. **Khế ước xã hội mới.** Phần lời của AI bị đánh thuế để nuôi cả người già lẫn người trẻ. Vòng xoáy bị cắt ở khâu việc làm: người trẻ có lại sự ổn định, và có thể có lại lý do để sinh con.

Kịch bản thứ ba đòi hỏi các nước phải phối hợp được, đúng thứ mà ván săn hươu ở trên cho thấy rất khó. Đó là lý do mình nghĩ nó khó xảy ra nhất, dù nó tốt nhất.

Ở một chỗ khác, **điểm Schelling** có thể giúp. Đó là điểm hội tụ tự nhiên khi các bên muốn phối hợp mà không nói chuyện được với nhau. Một chuẩn mở, một giao thức chung, một bộ mô hình mở mà ai cũng dùng có thể trở thành điểm hội tụ như vậy, giống cách TCP/IP từng trở thành nền chung của internet.

<!-- TODO(tác giả): nếu phải cược, bạn chọn kịch bản nào trong 5 đến 10 năm tới, và vì sao. -->

## Chiến lược của người chơi nhỏ

Ở [bài trước](/blog/hau-vibe-code/), mình đã nói về chuyện mài dao: học thêm, làm chắc nghề. Bài này mình muốn nói một điều khác. Khi bàn cờ bị lệch, chơi giỏi hơn chưa đủ. Đôi khi phải đổi bàn chơi.

- **Tránh những trò đua tốc độ với máy.** Nếu một việc thắng thua chỉ ở chỗ ai nhanh hơn, ai rẻ hơn, máy sẽ thắng.
- **Xây tín hiệu khó làm giả.** Sản phẩm thật có người dùng thật. Uy tín tích luỹ qua nhiều năm. Cộng đồng biết mặt mình. Đó là những thứ AI không sao chép được.
- **Nâng phương án dự phòng của chính mình.** Đừng chỉ bán giờ code. Sở hữu một thứ gì đó: người dùng, kênh phân phối, một ngách nhỏ. Người có phương án dự phòng tốt thì ngồi vào bàn mặc cả với tư thế khác.

Trong game, khi meta lệch, mình chờ bản vá. Ngoài đời không có bản vá nào tự đến. Nhưng người chơi biết luật thì ít nhất cũng biết mình đang đứng ở đâu trên bàn cờ, và nước đi nào còn mở.
