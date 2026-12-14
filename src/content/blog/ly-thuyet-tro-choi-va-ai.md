---
title: "Ván cờ không ai điều khiển: soi AI bằng lý thuyết trò chơi"
description: Không cần âm mưu, chỉ cần động cơ trùng nhau. Dùng lý thuyết trò chơi để nhìn AI, việc làm, kinh tế, bong bóng, địa chính trị và câu hỏi lớn nhất là thế giới sau AI sẽ cân bằng ra sao.
date: 2026-12-14
tags: [AI, lý thuyết trò chơi, kinh tế, việc làm, suy nghĩ]
draft: false
---

Ai chơi game online đủ lâu chắc đều gặp cảnh này: một bản cập nhật ra, có một tướng hay một lối chơi mạnh hơn hẳn phần còn lại. Vài tuần sau, trận nào cũng gặp nó. Ai cũng chán, nhưng không ai dám bỏ, vì bỏ là thua. Cả cộng đồng kẹt trong một trạng thái không ai thích, mà cũng không ai tự mình thoát ra được.

<!-- TODO(tác giả): một ví dụ meta lệch thật trong game bạn từng làm hoặc từng chơi. -->

Trong lý thuyết trò chơi, trạng thái đó có tên: **cân bằng Nash**. Đó là điểm mà không người chơi nào có lợi nếu tự mình đổi nước đi, khi những người khác giữ nguyên. Cân bằng không có nghĩa là tốt. Nó chỉ có nghĩa là ổn định.

Trong game, khi meta lệch, đội phát triển ra một bản vá. Ngoài đời không có đội phát triển nào cả. Luật chơi do chính những người chơi viết, và họ viết theo lợi ích của mình.

Bài này dùng cách nhìn đó để soi cơn sốt AI. Câu hỏi ở đây không phải AI giỏi đến đâu, mà là: **ai đang chơi, mỗi người muốn gì, và vì sao ai cũng thấy kết cục xấu mà vẫn phải đi nước đó?**

> **Trước khi đọc.** Bài này là những giả định, không phải khẳng định. Mình gom dữ kiện và thông tin từ nhiều nguồn, bóc ra vài góc của thời cuộc hiện tại mà mình thấy có liên kết với nhau, rồi dùng lý thuyết trò chơi để phân tích. Phần lớn bài đứng trên những phỏng đoán về động cơ của người chơi. Mình không nói có ai đứng sau giật dây. Mình chỉ muốn chỉ ra rằng không cần ai giật dây, mọi thứ vẫn có thể diễn ra như thể có. Bạn hoàn toàn có thể đặt giả định khác và đi tới kết luận khác.

## Trẻ cậy cha, già cậy AI

Hãy bắt đầu từ một câu hỏi có vẻ lạc đề: vì sao người trẻ không chịu sinh con?

Tỷ suất sinh của Hàn Quốc từng chạm đáy khoảng 0,72 con mỗi phụ nữ vào năm 2023, thấp nhất thế giới. Nhật, Ý, Tây Ban Nha, Trung Quốc đều đang đi cùng đường. Việt Nam cũng đã xuống dưới mức sinh thay thế.

Giờ nhìn sang hệ thống lương hưu. Ở hầu hết các nước, lương hưu chạy theo kiểu "người đang làm đóng, người đã nghỉ nhận". Thế hệ hôm nay nuôi thế hệ hôm qua, với lời hứa rằng thế hệ ngày mai sẽ nuôi lại mình.

Kinh tế học gọi đây là **mô hình thế hệ chồng lấn** (Samuelson, 1958). Dưới góc lý thuyết trò chơi, nó là một trò chơi giữa các thế hệ. Nó chỉ đứng vững khi mỗi thế hệ sau chịu chơi tiếp. Người trẻ né đóng bảo hiểm là "phản bội" thẳng trong trò chơi đó. Không sinh con thì kín đáo hơn: nuôi con là chi phí riêng của từng nhà, nhưng đứa trẻ lớn lên sẽ đóng quỹ hưu cho tất cả mọi người. Đó là bài toán **kẻ đi nhờ**, và ai cũng có lý do để đi nhờ. Họ không xấu. Nhà quá đắt, việc quá bấp bênh, lời hứa lương hưu thì quá xa.

Phía bên kia bàn cờ là thế hệ baby boomer, và theo sau là Gen X đang sắp nghỉ hưu. Họ nắm phần lớn tài sản. Họ đông, đi bầu đều đặn, và có tiếng nói lớn trong chính sách. Họ cần một thứ: dòng tiền để nuôi mình khi lực lượng lao động teo lại.

Có hai cách để có dòng tiền khi thiếu người làm. Một là nhập cư, chuyện rất nhạy cảm về chính trị, và phần sau sẽ quay lại chuyện này. Hai là tăng năng suất cho mỗi người còn lại. AI là lời hứa lớn nhất về cách thứ hai.

Điều này có tiền lệ. Acemoglu và Restrepo (2022) cho thấy những nước già hoá nhanh như Hàn Quốc, Nhật, Đức đầu tư vào robot công nghiệp nhiều hơn hẳn các nước khác. Thiếu lao động thì vốn chạy vào tự động hoá.

Thứ tự ở đây quan trọng. Tỷ suất sinh đã giảm từ lâu, trước cả cơn sốt AI. Thiếu người làm nên người ta đổ tiền vào AI để lấp chỗ trống. AI không phải nguyên nhân gốc của chuyện ít sinh. Nó là câu trả lời cho chuyện ít sinh, và như phần dưới sẽ thấy, câu trả lời đó lại làm bài toán nặng thêm.

### Không cần nhạc trưởng

Nhìn từ xa, chuyện này giống một kế hoạch. Mình nghĩ không cần thế. Chỉ cần mỗi người chơi tự chọn nước đi tốt nhất cho mình:

- Chính phủ cần năng suất để giữ quỹ hưu không vỡ.
- Cử tri lớn tuổi muốn giữ quyền lợi đã có.
- Quỹ hưu trí cần lợi nhuận đủ cao để trả cho thành viên, nên rót tiền vào chính những công ty đang đốt tiền cho AI. Tiền tiết kiệm của người già gián tiếp tài trợ cho thứ được kỳ vọng sẽ nuôi họ.
- Big Tech muốn giành vị thế độc quyền trong một thị trường mới.

Bốn động cơ khác nhau, cùng chỉ về một hướng: đổ tiền vào AI. Không ai cần ngồi lại với nhau. Kết quả vẫn giống như có người điều phối.

Cũng phải công bằng: Mỹ già hoá chậm hơn Nhật và châu Âu, nhờ nhập cư, mà lại dẫn đầu AI. Đồng tiền lớn nhất chảy vào AI là tiền mặt của Big Tech và quỹ mạo hiểm đi tìm lợi nhuận, không phải tiền chính phủ lo lương hưu. Nên già hoá không phải động cơ trực tiếp. Nó là lực đẩy nền: nó khiến chính phủ dễ dãi với AI, khiến quỹ hưu chịu rót tiền, khiến cả xã hội chấp nhận cược lớn. Cuộc đua giữa các công ty mới là cái chân ga.

### Củi khô chờ mồi lửa

Già hoá đã diễn ra hàng chục năm. Vậy vì sao cái chân ga đó chỉ mới được đạp mạnh vài năm gần đây?

Mạng nơ-ron không phải thứ mới. Gradient descent, backpropagation, deep learning đều đã có từ lâu. Những mô hình hôm nay về bản chất vẫn là họ hàng của những gì người ta làm từ thời machine learning.

Phần mới có thật. Kiến trúc Transformer ra đời năm 2017. GPU và CUDA đủ mạnh để huấn luyện ở quy mô lớn. Cách tinh chỉnh bằng phản hồi của con người giúp mô hình biết trò chuyện. Năm 2020, các nghiên cứu về quy luật mở rộng (scaling laws) cho thấy: cứ đổ thêm dữ liệu, phần cứng và điện, mô hình sẽ khôn lên khá đều đặn.

Nhưng nền móng đã nằm sẵn trên bàn từ trước. Thứ thiếu là người chịu đốt tiền. Quy luật mở rộng cho họ lý do để đốt, và bài toán dân số cho họ lý do để không dừng.

### Ouroboros

Người Hy Lạp cổ có hình con rắn Ouroboros, tự nuốt lấy đuôi mình, vòng tròn không có điểm đầu cũng không có điểm cuối. Đến đây thì trò chơi giữa các thế hệ cũng thành một con Ouroboros như vậy.

Tỷ suất sinh giảm, nên người ta đầu tư AI để lấp chỗ thiếu người. Nhưng AI thay thế việc làm, mà người bị thay trước lại là người trẻ. Người trẻ bấp bênh hơn thì càng ít sinh con. Càng ít sinh thì càng thiếu lao động. Càng thiếu lao động thì càng phải dựa vào AI.

![Con rắn Ouroboros tự ngậm đuôi thành vòng tròn, chạy theo chiều kim đồng hồ qua bốn điểm: thiếu người làm, đổ tiền vào AI để lấp chỗ trống, AI thay việc người trẻ, càng ngại sinh con](../../assets/uploads/ly-thuyet-ouroboros.svg)
*Vòng xoáy tự cắn đuôi: mỗi nước đi đều hợp lý, cả vòng thì không.*

Có một chỗ trớ trêu. Robot trong nghiên cứu của Acemoglu và Restrepo bù cho lao động chân tay tuổi trung niên, đúng nhóm đang thiếu. AI hôm nay lại cắt vào lao động trí óc tuổi trẻ, đúng nhóm cần có việc để lập gia đình.

Chuyện này có tên: **nghịch lý Moravec**. Những việc con người thấy khó, như viết code, đọc luật, phân tích số liệu, lại dễ tự động hoá. Những việc ai cũng làm được, như đỡ một cụ già đứng dậy hay dọn một căn bếp, lại cực khó với máy. Ngay trong nhà máy, một cánh tay robot chuyên hàn hay một băng chuyền vẫn nhanh hơn, rẻ hơn, bền hơn một con robot hình người phải tự giữ thăng bằng. Xã hội già hoá cần nhất là người chăm sóc người già, nhưng công nghệ lại tạo ra thứ thay người trẻ trước.

AI là một bản vá vội: chữa được lỗi thiếu người, nhưng làm hỏng luôn nguồn sinh ra người chơi mới.

Mỗi người chơi trong vòng này đều hành động hợp lý cho riêng mình, nhưng cả hệ thống tự khoá vào một **vòng xoáy xấu**. Không bên nào có lý do để tự thoát ra trước.

Muốn thấy vòng xoáy này chạy ngoài đời ra sao, cứ nhìn vào những chiếc ghế văn phòng.

## Ghế nào cũng nóng

AI không chọn riêng một nghề. Người dịch thuật, viết nội dung, thiết kế đồ hoạ, kế toán, chăm sóc khách hàng, trợ lý luật, chuyên viên phân tích, lập trình viên: ai làm việc với chữ, số, hình ảnh và code trên máy tính đều đang ngồi trên cùng một loại ghế. Mình lấy nghề dev làm ví dụ, vì đó là nghề mình biết rõ nhất và cũng là nghề bị đụng tới sớm nhất. Nhưng những gì dưới đây đúng với gần như mọi nghề văn phòng.

### Chạy nhanh hơn để đứng yên

Khi AI mới ra, ai dùng sớm thì nhanh hơn đồng nghiệp. Một dev viết code nhanh gấp đôi, một người dịch xong tài liệu trong một buổi thay vì một tuần. Đó là lợi thế thật. Nhưng lợi thế đó không giữ được. Khi ai cũng dùng, mặt bằng chung dâng lên, và kỳ vọng của công ty dâng theo. AI trở thành meta mới của mọi nghề: dùng sớm thì thắng, đến khi cả phòng cùng dùng thì ai bỏ là thua.

Đây là một **cuộc đua vị thế** (positional arms race). Mỗi người bỏ thêm công sức chỉ để giữ nguyên chỗ đứng của mình. Kết quả chung: ai cũng làm nhiều hơn, không ai được nhiều hơn, và phần năng suất dư ra chảy về phía người thuê.

### Tre già, măng không được mọc

Vấn đề gốc không nằm ở chỗ công ty ngại đào tạo. Vấn đề là AI đã làm phần việc của người mới vào nghề tốt hơn chính họ. Với dev, đó là viết code theo mẫu, sửa lỗi quen thuộc, viết test. Với người dịch, đó là bản dịch nháp. Với kế toán, đó là nhập liệu và đối chiếu chứng từ. Với chăm sóc khách hàng, đó là trả lời những câu hỏi lặp lại. AI làm nhanh hơn, rẻ hơn, không nghỉ, không cần người kèm. Đặt lên bàn cân, một công ty không có lý do kinh tế nào để chọn người.

Và lằn ranh đó không đứng yên. Mỗi đợt mô hình mới lại lấn thêm một phần việc mà hôm qua còn được coi là việc của người lâu năm: thiết kế hệ thống, review code, soạn hợp đồng, phân tích một bộ số liệu lạ. Người lâu năm hôm nay vẫn giữ được chỗ nhờ kinh nghiệm, nhờ hiểu việc và chịu trách nhiệm khi có sự cố. Nhưng không ai dám chắc phần đó còn đủ dày sau vài đợt nâng cấp nữa. Senior cũng không ngồi vững.

![Chiếc thang nghề nghiệp: ba bậc dưới cùng đã thành khối AI, một bậc ở giữa đang bị lấn, lằn ranh AI có mũi tên đi lên; người mới đứng dưới đất không có bậc nào để bước, người lâu năm ở bậc trên đứng chao đảo](../../assets/uploads/ly-thuyet-bac-thang.svg)
*Bậc đầu tiên của người mới đã thuộc về máy.*

Từ đó mới sinh ra góc thứ hai: bài toán **kẻ đi nhờ** (free-rider). Một người giỏi nghề cần năm đến mười năm để thành hình, và phần lớn thời gian đó họ là người mới, làm chậm, làm sai, cần người kèm. Với từng công ty, nước đi hợp lý là để AI làm phần việc của người mới, khi cần người giỏi thì đi tuyển từ công ty khác. Công ty nào đào tạo thì gánh chi phí, công ty khác hưởng thành quả.

Khi ai cũng chọn đi nhờ, ta có **bi kịch của mảnh đất chung**: một đến hai thế hệ nữa, sẽ không còn người giỏi nghề để mà tuyển. Trừ khi lúc đó AI đã làm được cả việc của người lâu năm, và đó chính là canh bạc mà nhiều công ty đang ngầm đặt.

Người trẻ không có bậc thang đầu tiên để bước lên thì không có thu nhập ổn định. Không có thu nhập ổn định thì không lập gia đình. Vòng xoáy ở trên quay đúng ở khâu này.

### Vàng thau lẫn lộn

Người trẻ muốn chen vào bậc thang còn lại thì gặp thêm một bức tường nữa.

Ngày xưa, một CV đẹp, một portfolio chỉn chu, một bài test về nhà làm tốt, một thư xin việc viết khéo là **tín hiệu** có giá trị. Lý do là chúng tốn công. Người kém khó làm giả được.

Trong lý thuyết trò chơi, đây là **trò chơi tín hiệu** (Spence, 1973). Tín hiệu chỉ có giá trị khi nó đắt với người kém hơn là với người giỏi.

AI kéo chi phí của mọi tín hiệu đó về gần bằng không. Ai cũng có CV đẹp, ai cũng có portfolio, ai cũng giải được bài test về nhà. Nhà tuyển dụng không còn phân biệt được ai với ai. Thị trường rơi vào cảnh mà Akerlof gọi là **thị trường xe cũ**: khi người mua không phân biệt được xe tốt với xe dỏm, họ chỉ chịu trả giá của xe dỏm, và người có xe tốt rời chợ.

Đó là lý do đơn ứng tuyển tăng vọt mà tuyển dụng lại đóng băng. Công ty quay về những tín hiệu khó làm giả: người quen giới thiệu, sản phẩm thật đang chạy, phỏng vấn trực tiếp.

<!-- TODO(tác giả): quan sát của bạn về tuyển dụng ngành game, tech và các nghề khác ở Việt Nam cuối 2026. -->

## Bánh to ra, đĩa ai đầy?

Mỗi công ty, ở mỗi nghề, đều đứng trước cùng một lựa chọn: dùng máy rẻ hơn hay thuê người. Khi hàng triệu lựa chọn nhỏ như vậy cộng lại, bài toán của từng công ty tràn ra cả nền kinh tế.

### Ngắn hạn: cưa cành mình đang ngồi

Với từng công ty, thay nhân viên bằng AI là hợp lý: chi phí giảm, lợi nhuận tăng, cổ phiếu lên. Nhưng nhân viên của công ty này là khách hàng của công ty kia. Khi tất cả cùng cắt người, tổng cầu teo lại, và chính các công ty đó bán được ít hơn.

Đây là một bài toán **hành động tập thể**. Sức mua của xã hội là thứ dùng chung. Kể cả khi mọi công ty khác giữ người để giữ sức mua, một công ty vẫn có lợi nếu tự cắt người và hưởng sức mua do người khác tạo ra. Ai cũng tính như vậy, nên ai cũng cắt. Lựa chọn tốt nhất cho từng người không cộng lại thành lựa chọn tốt nhất cho tất cả.

### Dài hạn: ai cầm dao chia bánh

AI có thể làm chiếc bánh kinh tế to ra rất nhiều. Câu hỏi là ai được phần lớn hơn.

Lý thuyết trò chơi trả lời bằng **mặc cả Nash**: phần của mỗi bên phụ thuộc vào việc họ được gì nếu đàm phán đổ vỡ, gọi là phương án dự phòng. Ai có phương án dự phòng tốt hơn thì có quyền mặc cả cao hơn.

AI làm phương án dự phòng của người nắm vốn và năng lực tính toán (compute) mạnh lên: không thuê người thì vẫn có máy. Nó làm phương án dự phòng của người lao động yếu đi: không làm cho công ty này thì việc ở công ty khác cũng đang bị máy làm. Bánh to ra, nhưng phần chia lệch hẳn về vốn.

Và trong ván mặc cả này có một bên thứ ba thường bị quên: người đã nghỉ hưu, sống bằng thuế và bảo hiểm của người đang làm. Nếu phần lời của AI chảy về vốn mà không chảy qua tiền lương, quỹ hưu mất nguồn thu đúng lúc nó cần nhất. Vòng xoáy ở đầu bài lại quay thêm một nhịp.

![Hai chiếc bánh: trước AI nhỏ và chia cân hơn, sau AI to hơn nhưng phần lớn thuộc về vốn; bên dưới là bập bênh nghiêng hẳn về phía khối vốn và compute, đẩy người lao động và người hưu lên cao](../../assets/uploads/ly-thuyet-chia-banh.svg)
*Ai có phương án dự phòng tốt hơn thì kéo được phần bánh lớn hơn.*

Lợi thế cũng dồn về những thứ không in thêm được. Khi trí tuệ rẻ đi, đất, vàng, cổ phần, hạ tầng và cả Bitcoin trở thành chỗ trú cho người đã có vốn. Người trẻ thì chưa có gì để mang vào chỗ trú. Chuyện giữ tài sản thế nào trước AI, từ ngân hàng tới crypto, mình để dành cho một bài riêng.

## Trọng tài cũng xuống sân

Nhìn đến đây, bàn cờ rõ ràng đã lệch: việc làm teo lại, bánh nghiêng về vốn, quỹ hưu mất nguồn thu, người trẻ mất đường lên. Nếu ngoài đời có một đội phát triển đứng ra tung bản vá, đó phải là các chính phủ. Vấn đề là chính phủ cũng đang ngồi trong bàn cờ.

### Một tay đánh hai bàn cờ

Chính phủ không chơi một ván, mà chơi hai ván cùng lúc. Robert Putnam gọi đây là **trò chơi hai tầng**: một tầng đàm phán với nước ngoài, một tầng giữ lá phiếu và sự ổn định trong nước. Thường thì một nước đi có lợi ở tầng này lại gây hại ở tầng kia. Ở ván AI thì tệ hơn: lực kéo mạnh nhất ở cả hai tầng cùng chỉ về một phía, là tăng tốc.

Với AI, tầng trong nước chính là vòng xoáy thế hệ ở đầu bài. Cử tri lớn tuổi cần quỹ hưu được giữ. Cử tri trẻ cần việc làm. AI hứa giải bài toán thứ nhất bằng cách làm khó bài toán thứ hai.

Hai bên này không nặng ký như nhau. Ở những nước đang già đi, cử tri lớn tuổi, gồm boomer và Gen X đang sắp nghỉ hưu, chiếm phần lớn trong số người thực sự đi bầu, và kỳ bầu cử nào cũng đi. Millennial và Gen Z đi bầu thưa hơn, nên lá phiếu của họ nhẹ hơn nhiều. Lá phiếu quyết định ai thắng cử, nên chính sách thường nghiêng về phía người lớn tuổi, kể cả khi cái giá rơi vào người trẻ. Người trẻ đến sau, thấy nhà đã đắt, bậc đầu tiên đã mất, nên nhiều người không còn tin luật chơi công bằng và dần bỏ cuộc. Còn với cử tri lớn tuổi, AI là lời giải tiện: máy làm ra của cải thay cho lớp trẻ đã nản.

### Bản vá nào ít mất phiếu hơn?

Đặt mình vào ghế chính trị gia. Thiếu người làm, quỹ hưu căng, phải vá. Trên bàn có hai bản vá: nhập cư và AI. Mỗi bản vá được chấm bằng một thước đo rất đời thường: nó làm mình mất bao nhiêu phiếu.

Nhập cư vá được ngay. Người nhập cư thường trẻ, vào làm ở nhà máy, công trường, nhà dưỡng lão, đóng thuế và bảo hiểm vào chính quỹ đang trả lương hưu. Nhưng nó đắt về phiếu. Tác động thật lên lương người bản xứ vẫn còn tranh cãi, còn chính trị thì chạy theo cảm nhận: các đảng chống nhập cư lớn lên ở nhiều nước châu Âu, trong đó có cả cử tri trẻ.

AI thì rẻ về phiếu. Máy không cần visa, không đi bầu, không xuống đường, không làm nóng cuộc tranh cãi về bản sắc. Với cử tri lớn tuổi, nó đi kèm một lời hứa dễ nghe: năng suất tăng thì quỹ hưu được giữ. Đặt hai bản vá cạnh nhau, AI là nước đi an toàn hơn cho ghế của chính trị gia.

Cái giá của bản vá AI rơi vào người trẻ: như ở phần "Tre già, măng không được mọc", AI lấy đúng những bậc đầu tiên trên thang nghề của họ. Câu hỏi là họ có đủ sức buộc chính phủ hãm lại không. Trong lý thuyết trò chơi, chính trị gia chỉ nhượng bộ trước một **lời đe doạ đáng tin**: nhóm nào tước được ghế của họ ở kỳ bầu tới thì nhóm đó được lắng nghe.

Châu Âu đã cho thấy lời đe doạ của người trẻ yếu đến đâu. Năm 2010, sinh viên Anh xuống đường phản đối học phí ở England tăng gần gấp ba. Cùng năm đó, chính phủ công bố cơ chế "khoá ba" (triple lock) giữ lương hưu tăng đều mỗi năm. Năm 2011, phong trào Indignados ở Tây Ban Nha nổ ra khi gần một nửa lao động trẻ thất nghiệp, và đến 2024–2025 người trẻ nước này lại xuống đường vì tiền thuê nhà. Biểu tình ồn ào, nhưng không biến thành phiếu bầu, nên chính sách vẫn giữ phần của người già.

Nếu người trẻ không giữ nổi học phí hay tiền nhà bằng biểu tình, khó mà tin họ giữ nổi việc làm trước AI theo cách đó. Đây là lý do vì sao trong ván trong nước, bên muốn hãm phanh AI lại là bên yếu nhất.

![Sơ đồ hai bản vá cho bài toán thiếu người làm. Nhập cư lấp chỗ trống nhanh nhưng mất nhiều phiếu vì tranh cãi bản sắc. AI chỉ là một lời hứa về năng suất nhưng gần như không mất phiếu, nên được chọn. Người trả giá là người trẻ, mất những bậc đầu tiên trên thang nghề, nhưng ít phiếu nên biểu tình không thành lời đe doạ đáng tin; châu Âu đã cho thấy điều đó qua các cuộc biểu tình về học phí, việc làm và tiền nhà](../../assets/uploads/ly-thuyet-hai-ban-va.svg)
*Chính trị gia không chọn bản vá tốt nhất, mà chọn bản vá ít mất phiếu nhất.*

<!-- TODO(kiểm tra): mốc học phí Anh 2010 và triple lock, tỷ lệ thất nghiệp lao động trẻ Tây Ban Nha 2011, biểu tình nhà ở Tây Ban Nha 2024–2025, số liệu cử tri trẻ của các đảng chống nhập cư. -->

### Mỹ và Trung Quốc: không ai dám buông súng trước

Đó mới là tầng trong nước. Kể cả khi một chính phủ muốn hãm phanh để giữ việc làm cho dân, tầng đối ngoại cũng không cho họ dừng.

Giữa hai cường quốc, AI là một **thế lưỡng nan an ninh**: mỗi bên tăng sức mạnh để phòng thủ, nhưng bên kia nhìn thấy đó là đe doạ, và cũng tăng theo.

Thời chiến tranh lạnh, hai bên vẫn ký được hiệp ước hạt nhân. Lý do là đầu đạn và tên lửa đếm được, thanh sát được. AI thì không. GPU dễ giấu, mô hình là một file sao chép được, nghiên cứu nằm trong đầu người. Đây là **bài toán cam kết**: không ai tin lời hứa dừng của bên kia, vì không có cách nào kiểm chứng. Nên không ai dừng.

Lệnh cấm xuất khẩu chip là một nước đi trong ván này: không kiểm soát được mô hình thì kiểm soát phần cứng, thứ duy nhất còn đếm được.

### Thi nhau hạ rào

Về luật lệ, các nước lại rơi vào một thế lưỡng nan tù nhân nhiều người. Nếu tất cả cùng siết luật AI, cả thế giới an toàn hơn. Nhưng kể cả khi mọi nước khác đều siết, một nước nới lỏng vẫn hút được công ty và vốn về mình. Nên nới lỏng luôn là nước đi hấp dẫn, dù nước khác làm gì.

Đó là **cuộc đua xuống đáy**: ai nới lỏng hơn thì hút được nhiều vốn hơn. Thuế AI và thu nhập cơ bản (UBI) mắc đúng bẫy này. Nước nào đánh thuế AI trước sẽ đẩy công ty AI sang nước khác. Ai cũng biết bàn cờ cần một bản vá, nhưng không nước nào dám tung bản vá một mình.

![Ván kéo co: ba người kéo về phía tăng tốc gồm Mỹ và Trung Quốc, các nước khác đang thi nhau hạ rào, và boomer cùng Gen X, nhiều lá phiếu, cần AI làm ra của cải thay cho lớp trẻ đã nản; chỉ một người kéo về phía hãm lại là millennial và Gen Z, đến sau, thấy luật chơi bất công nên dần bỏ cuộc và ít đi bầu. Nút dây ở giữa là chính phủ, đã bị kéo lệch khỏi vạch giữa về phía tăng tốc](../../assets/uploads/ly-thuyet-hai-tang.svg)
*Ba chọi một, nút dây không đứng yên ở giữa được.*

## Đã cưỡi lên lưng cọp

Chính phủ không tự phanh được. Vậy những người đang cầm vô lăng, các lab AI và dòng tiền nuôi họ, có dừng khi thấy rủi ro hay thấy mùi bong bóng không?

### Không ai dám nhả ga

Các lab AI đang chơi một **thế lưỡng nan tù nhân** kinh điển. Nếu tất cả cùng đi chậm, cùng làm kỹ phần an toàn, cả ngành đều được lợi. Nhưng nếu mình đi chậm mà đối thủ không, mình tụt lại cả về sản phẩm lẫn người giỏi lẫn tiền đầu tư. Nên ai cũng tăng tốc, dù ai cũng biết cùng tăng tốc là tệ hơn. Ở thế này, tăng tốc là nước đi trội: đối thủ làm gì thì mình tăng tốc vẫn lợi hơn.

![Ma trận hai nhân hai giữa Lab A và Lab B: ô cả hai đi chậm là tốt nhất cho ngành, nhưng từ mọi ô, mũi tên đổi nước đi đều dẫn về ô cả hai cùng tăng tốc, nơi cả hai cùng thiệt, được đánh dấu là cân bằng Nash](../../assets/uploads/ly-thuyet-luong-nan-lab.svg)
*Ai cũng thấy cùng đi chậm tốt hơn, nhưng không ai dám nhả ga trước.*

Song song là **chiến tranh tiêu hao** (war of attrition). Các lab đốt hàng chục tỷ đô vào trung tâm dữ liệu và bán API dưới giá vốn. Mục tiêu không phải lời ngay. Mục tiêu là trụ lâu hơn đối thủ. Người thắng là người cạn tiền sau cùng.

Và phía cuối đường đua có một giải thưởng được treo rất cao: **AGI**, trí tuệ nhân tạo tổng quát, làm được hầu hết việc trí óc của con người. Nếu tin rằng ai tới AGI trước sẽ nắm gần như tất cả, thì đây là cuộc đua **người thắng lấy tất cả**: về nhất là có tất cả, về nhì gần như bằng không. Ở thế đó, đốt bao nhiêu tiền cũng còn hợp lý, miễn là không về nhì. Điều này giải thích vì sao các lab sẵn sàng chi vượt xa mọi logic lợi nhuận của ngành phần mềm.

Hay ở chỗ, lý thuyết trò chơi không cần biết họ tin thật hay chỉ nói vậy để gọi vốn. Chỉ cần đối thủ và thị trường tin, cuộc đua vẫn diễn ra y như vậy.

Nếu AGI thành thật, ván mặc cả giữa vốn và lao động ở phần trước cũng đổi hẳn. Phương án dự phòng của người lao động không chỉ yếu đi mà rơi về gần bằng không. Lúc đó, chuyện chia bánh không còn là bài toán kinh tế nữa, mà là bài toán quyền lực chính trị.

### Nhạc còn chơi thì còn nhảy

AGI còn xa hay gần thì chưa ai biết. Nhưng tiền thì phải đổ từ hôm nay, và thứ quyết định tiền chảy đi đâu là thị trường chứng khoán.

Keynes từng so thị trường chứng khoán với một **cuộc thi sắc đẹp** trên báo. Người chơi không cần chọn người đẹp nhất. Họ cần chọn người mà *người khác* nghĩ là đẹp nhất. Định giá các công ty AI bây giờ chạy theo đúng logic đó: không ai cần tin AI đáng giá như vậy, chỉ cần tin người khác sẽ trả giá cao hơn.

Còn các CEO? Họ đang ở trong một **quan hệ uỷ quyền** (principal-agent). Họ tiêu tiền của cổ đông chứ không phải tiền của mình. Nhìn vào phần thưởng của chính họ:

- Cược lớn vào AI, AI thắng: anh hùng.
- Cược lớn vào AI, AI thua cùng cả ngành: "ai cũng thế mà", vẫn giữ ghế.
- Không cược, AI thắng: mất ghế ngay.

Với cá nhân CEO, cược luôn là nước đi an toàn hơn. Rủi ro dồn về phía cổ đông, mà như đã nói, trong số cổ đông có cả quỹ hưu trí.

Robot hình người là một ví dụ rõ của chuyện bán kỳ vọng. Những clip robot nhảy múa, gấp quần áo, nhiều khi có người điều khiển từ xa phía sau, là **lời nói rẻ** (cheap talk): làm ra không tốn bao nhiêu, nên không chứng minh được gì. Nó khác hẳn tín hiệu thật ở phần việc làm, thứ phải đắt và khó làm giả. Tín hiệu tốn kém thật nằm ở tầm quốc gia: Mỹ và Trung Quốc đang đổ tiền thật vào chuỗi cung ứng động cơ, pin, cảm biến và nhà máy.

Robot hình người có chỗ đứng thật, nhưng hẹp hơn lời quảng cáo, như đã nói ở phần nghịch lý Moravec. Lời hứa thì cứ phải lớn, vì nó giữ cho giá cổ phiếu và dòng vốn tiếp tục chảy.

### Túi trái sang túi phải

Bong bóng nào cũng cần dòng tiền. Bong bóng AI có một đặc điểm lạ: một phần lớn dòng tiền chạy vòng quanh giữa chính những người trong cuộc.

Nhìn vào các thương vụ lớn mấy năm gần đây:

- Nvidia tuyên bố đầu tư tới hàng chục tỷ đô vào OpenAI. OpenAI dùng tiền đó xây trung tâm dữ liệu, và mua chip của Nvidia.
- Từ năm 2023, Nvidia rót vốn vào các công ty cho thuê GPU như CoreWeave, rồi chính Nvidia lại thuê ngược năng lực tính toán của họ.
- AMD trao cho OpenAI quyền mua cổ phiếu AMD, đổi lấy cam kết OpenAI mua chip AMD.
- Oracle ký hợp đồng cloud hàng trăm tỷ đô với OpenAI, rồi đi vay để mua chip Nvidia phục vụ hợp đồng đó.
- Samsung và SK Hynix ký thư bày tỏ ý định cung cấp chip nhớ cho các dự án trung tâm dữ liệu của OpenAI. Đó là ý định, chưa phải đơn hàng ràng buộc thanh toán.

<!-- TODO(kiểm tra): đối chiếu con số và thời điểm của từng thoả thuận trước khi đăng. -->

![Vòng tiền chạy theo chiều kim đồng hồ: nhà làm chip rót vốn cho lab AI, lab AI trả tiền thuê hạ tầng cloud, hạ tầng cloud mua chip của nhà làm chip; ở giữa là doanh thu, định giá, huy động thêm cùng tăng; bên ngoài là câu hỏi người dùng cuối trả bao nhiêu tiền thật](../../assets/uploads/ly-thuyet-vong-tien.svg)
*Cùng một đồng tiền đi một vòng, mỗi chặng lại được ghi thêm một lần doanh thu.*

Tiền đi một vòng: nhà cung cấp rót vốn cho khách hàng, khách hàng dùng chính số tiền đó mua hàng của nhà cung cấp. Doanh thu tăng, định giá tăng, định giá cao lại dùng để huy động thêm tiền. Phần lớn giá trị nằm trên giấy: cổ phần, quyền mua cổ phiếu, hợp đồng nhiều năm, thư cam kết. Tiền mặt thật thì ít hơn nhiều so với con số trên báo.

Dưới góc lý thuyết trò chơi, vòng tiền này là một **trò chơi phối hợp niềm tin**. Mỗi bên chỉ được lợi khi tất cả cùng tin rằng nhu cầu AI là thật và còn tăng. Hợp đồng chéo biến các bên thành **con tin của nhau**: không ai dám rút ra trước, vì rút là làm sụp cả vòng, trong đó có tài sản của chính mình. Đó là một cách cam kết rất mạnh. Nhưng nó cũng có nghĩa là khi niềm tin đổi chiều, tất cả cùng đổ, không ai đứng ngoài được.

Câu hỏi đáng hỏi không phải "có bong bóng không", mà là: khi trừ hết những khoản tiền chạy vòng quanh, còn lại bao nhiêu tiền thật từ người dùng cuối trả cho AI?

### Tiệc tàn mới lộ hoá đơn

Câu hỏi đó không mới. Lần gần nhất thế giới phải trả lời nó là năm 2000.

Thời dot-com, Lucent và Nortel cũng cho các hãng viễn thông vay tiền để mua thiết bị của chính mình. Khi bong bóng vỡ, khách hàng phá sản, khoản vay mất trắng, và doanh thu của Lucent, Nortel sụp theo. Phần lớn công ty có chữ ".com" trong tên biến mất. Nhưng internet thì không. Amazon, Google, eBay sống sót, vì chúng giải được những nhu cầu có thật: mua hàng, tìm thông tin, bán đồ cũ. Hàng nghìn km cáp quang xây thừa trong cơn sốt bỗng thành hạ tầng giá rẻ, nuôi cả làn sóng YouTube, mạng xã hội và điện toán đám mây sau đó.

Thật ra chúng ta luôn sống trong bong bóng. Đường sắt Anh những năm 1840, cáp quang năm 2000, nhà đất Mỹ năm 2007, crypto, giờ là AI. Chỉ có tên tài sản thay đổi.

Bong bóng vỡ khi cung vượt quá nhu cầu thật: xây nhiều hơn số người thật sự chịu trả tiền để dùng. Ngòi nổ thường là một trong hai thứ. Một là thời tiền rẻ kết thúc: lãi suất tăng, dòng vốn nuôi kỳ vọng bị cắt. Hai là một cú sốc làm lộ sự thật, như một đối thủ làm được rẻ hơn nhiều. DeepSeek đầu năm 2025 từng khiến cổ phiếu Nvidia rơi mạnh chỉ trong một ngày.

<!-- TODO(kiểm tra): mức giảm và ngày cụ thể của cổ phiếu Nvidia khi DeepSeek ra mắt. -->

Bong bóng vỡ là một đợt sàng lọc của thị trường. Trong cơn sốt, người chơi sống bằng niềm tin của người khác. Khi niềm tin rút đi, luật chơi đổi: chỉ ai có người dùng thật trả tiền thật mới trụ lại.

Mình nghĩ hậu AI nhiều khả năng sẽ đi đúng đường đó. Phần lớn sản phẩm "gắn AI cho có" sẽ mất. Các trung tâm dữ liệu xây thừa sẽ thành compute giá rẻ cho làn sóng sau. Và những ai dùng AI để giải được một nhu cầu có thật sẽ còn đứng đó, giống Amazon sau năm 2000.

## Sau cơn mưa, meta nào ở lại?

Bong bóng vỡ sẽ dọn bớt người chơi ảo, nhưng nó không tự quyết định thế giới sau đó vận hành theo luật nào.

Lý thuyết trò chơi không hứa một kết cục duy nhất. Nhiều trò chơi có **nhiều điểm cân bằng**, và cái nào thành hiện thực phụ thuộc vào luật chơi: thuế, bản quyền, chống độc quyền, mã nguồn mở. Công nghệ mở ra các khả năng, còn người viết luật chọn khả năng nào thành thật. Nói theo ngôn ngữ game, sau đợt sàng lọc sẽ có một meta mới ổn định. Mình thấy ba khả năng:

1. **Phong kiến số.** Vài công ty nắm compute, dữ liệu và mô hình. Phần lời của AI chảy về họ và cổ đông. Vòng xoáy thế hệ không bị cắt: người trẻ tiếp tục bấp bênh, tỷ suất sinh tiếp tục giảm, xã hội càng phụ thuộc vào máy.
2. **Trí tuệ rẻ như điện.** Mô hình mở (open-weight) đủ tốt khiến không ai độc quyền được tầng mô hình. Nhưng chip, điện và trung tâm dữ liệu vẫn nằm trong tay số ít, nên độc quyền chỉ dời xuống tầng dưới. Vòng xoáy chậm lại, nhưng chưa bị cắt. Lợi thế của người thường quay về những thứ AI không làm được: tài sản, quan hệ và uy tín có thật.
3. **Khế ước xã hội mới.** Phần lời của AI bị đánh thuế để nuôi cả người già lẫn người trẻ. Vòng xoáy bị cắt ở khâu việc làm: người trẻ có lại sự ổn định, và có thể có lại lý do để sinh con.

![Sơ đồ rẽ ba nhánh từ câu hỏi sau đợt sàng lọc, luật chơi chọn meta nào: phong kiến số làm vòng xoáy siết tiếp, trí tuệ rẻ như điện làm vòng xoáy chậm lại, khế ước xã hội mới cắt được vòng xoáy nhưng khó nhất vì các nước phải cùng phối hợp](../../assets/uploads/ly-thuyet-ba-kich-ban.svg)
*Ba meta có thể ổn định sau cơn mưa, khác nhau ở chỗ vòng xoáy thế hệ bị siết hay bị cắt.*

Kịch bản thứ ba đòi hỏi các nước phải phối hợp được, đúng thứ mà cuộc đua xuống đáy ở trên cho thấy rất khó. Đó là lý do mình nghĩ nó khó xảy ra nhất, dù nó tốt nhất.

Nếu luật chơi toàn cầu khó thống nhất, thứ có khả năng kéo bàn cờ ra khỏi kịch bản thứ nhất là một **điểm Schelling**: điểm hội tụ tự nhiên khi các bên muốn phối hợp mà không nói chuyện được với nhau. Big Tech không có lý do để phối hợp quanh một chuẩn mở. Nhưng phe còn lại thì có: các công ty nhỏ, cộng đồng, các nước đi sau. Nếu họ cùng tụ về một chuẩn mở, một giao thức chung, một bộ mô hình mở thay vì mỗi bên tự làm một kiểu, họ đủ sức làm đối trọng, giống cách TCP/IP từng trở thành nền chung của internet.

<!-- TODO(tác giả): nếu phải cược, bạn chọn kịch bản nào trong 5 đến 10 năm tới, và vì sao. -->

## Ngồi chiếu dưới, đi nước nào?

Dù kịch bản nào thắng, người viết luật vẫn là các nước lớn và các tập đoàn lớn. Phần lớn chúng ta, từ một nước đi sau như Việt Nam đến từng người đi làm thuê, không sửa được luật. Câu hỏi thực tế hơn là: khi ngồi chiếu dưới, nước đi nào còn hợp lý?

### Nước nhỏ: tránh voi chẳng xấu mặt nào

Một nước như Việt Nam không có cửa trong cuộc đua mô hình lớn nhất. Nói vậy để tính toán cho đúng chứ không phải tự ti: cái giá vào bàn quá cao, và người thắng chỉ có một hai.

Nước đi hợp lý cho người chơi nhỏ thường là:

- **Đi nhờ có chọn lọc.** Dùng mô hình mở thay vì tự xây từ đầu.
- **Không bỏ hết trứng vào một giỏ.** Không đặt hết vào một phía công nghệ.
- **Đánh vào chỗ người lớn không đánh.** Dữ liệu tiếng Việt, ứng dụng bản địa, kỹ sư hệ thống, năng lượng.

<!-- TODO(tác giả): theo bạn Việt Nam nên làm gì, và đâu là bẫy tốn tiền. -->

### Mỗi người: đổi bàn mà ngồi

Thu nhỏ thêm một nấc, logic vẫn vậy: đừng đánh ván mà đối thủ nắm hết lợi thế.

Ở [bài trước](/blog/hau-vibe-code/), mình đã nói về chuyện mài dao: học thêm, làm chắc nghề. Bài này mình muốn nói thêm một ý: khi bàn cờ đã lệch, có lúc chơi giỏi hơn thôi chưa đủ, mà phải tìm một bàn khác để ngồi.

- **Tránh những trò đua tốc độ với máy.** Nếu một việc thắng thua chỉ ở chỗ ai nhanh hơn, ai rẻ hơn, máy sẽ thắng.
- **Xây tín hiệu khó làm giả.** Sản phẩm thật có người dùng thật. Uy tín tích luỹ qua nhiều năm. Cộng đồng biết mặt mình. Đó là những thứ AI không sao chép được.
- **Nâng phương án dự phòng của chính mình.** Đừng chỉ bán giờ làm. Sở hữu một thứ gì đó: người dùng, kênh phân phối, một ngách nhỏ. Người có phương án dự phòng tốt thì ngồi vào bàn mặc cả với tư thế khác.

Trong game, khi meta lệch, mình chờ bản vá. Ngoài đời không có bản vá nào tự đến. Nhưng người chơi biết luật thì ít nhất cũng biết mình đang đứng ở đâu trên bàn cờ, và nước đi nào còn mở.
