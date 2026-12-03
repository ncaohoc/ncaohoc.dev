---
title: Hậu vibe code
description: Vibe coder đang hả hê, lập trình viên đang thất thế. Nhưng khi cơn sốt qua đi, ai sẽ sửa những hệ thống đã phình to, ai sẽ mua hết chỗ sản phẩm thừa, và người làm nghề nên làm gì lúc này?
date: 2026-12-03
tags: [AI, vibe coding, nghề lập trình, suy nghĩ]
---

Dạo này lướt mạng xã hội, mình hay gặp một kiểu bài đăng.

"Ngày xưa dev chảnh lắm. Mở miệng ra là API, là kiến trúc, là tối ưu, nói gì cũng phải có thuật ngữ cho người ngoài sợ. Giờ có AI rồi, tôi gõ vài dòng là ra cái app. Hoá ra cũng chẳng có gì ghê gớm."

Bên dưới là hàng trăm lượt thả tim, vài chục bình luận hả hê.

Đọc những dòng đó, mình thấy có phần đúng. Nhưng cũng có một điểm mù lớn. Bài này là vài suy nghĩ của một người làm nghề về giai đoạn sau cơn sốt vibe code: điều gì sẽ ở lại, điều gì sẽ trôi đi, và lập trình viên nên làm gì lúc thất thế.

## Phần đúng và điểm mù

Nói cho công bằng trước đã.

Vibe coding có cái hay thật. Một người bán hàng tự làm được công cụ quản lý đơn. Một giáo viên tự dựng được trò chơi cho học sinh. Một người có ý tưởng không còn phải chờ ai đó biết code mới thử được. Ngay cả dân trong nghề cũng vibe code mỗi ngày để dựng bản mẫu hay viết công cụ dùng một lần. Mở cửa cho nhiều người cùng làm là điều tốt.

Cũng phải thừa nhận: giới lập trình không vô tội. Có những người từng dùng thuật ngữ như một bức tường, nói cho người khác không hiểu để giữ vị thế. Cảm giác bị coi thường ấy là có thật, và cơn hả hê hôm nay một phần là món nợ cũ.

Thứ bài này muốn bàn không phải là những người dùng AI để làm việc. Mà là một tâm lý: coi thường kỹ thuật, và tin rằng gõ được yêu cầu là đã làm chủ được sản phẩm.

Điểm mù thứ nhất nằm ở nguồn gốc. Cái AI giúp bạn "gõ vài dòng ra app" không tự nhiên mà có. Nó được xây bởi những kỹ sư và nhà nghiên cứu, và học từ hàng triệu dòng mã nguồn mở, hàng triệu câu hỏi đáp, hàng triệu trang tài liệu mà lập trình viên để công khai, miễn phí, qua mấy chục năm. Mình đã viết riêng về chuyện này trong bài [Chia sẻ tri thức và số phận nghề lập trình](/blog/chia-se-tri-thuc-va-so-phan-nghe-lap-trinh/). Ông bà dạy "ăn quả nhớ kẻ trồng cây". Không ai bắt phải biết ơn. Nhưng chê người xây nền móng trong khi đang đứng trên chính nền móng đó thì hơi mâu thuẫn.

Điểm mù thứ hai quan trọng hơn. Gõ một yêu cầu đơn giản cho AI là việc ai cũng làm được. Mà việc ai cũng làm được thì không làm bạn khác biệt. Cảm giác "mình vừa làm được điều to lớn" phần nhiều là công của cỗ máy. Đừng nhầm năng lực của máy với năng lực của mình.

Vì vậy, cuộc chơi thật không phải dev đấu với vibe coder. Mà là người hiểu thứ mình đang làm, đấu với người không hiểu.

## Thầy bói xem voi

Mấy ông thầy bói mù cùng sờ một con voi. Ông sờ vòi bảo voi như con đỉa, ông sờ tai bảo như cái quạt, ông sờ chân bảo như cột đình. Ai cũng đúng một phần, và sai về toàn bộ.

Người vibe code một hệ thống mình không hiểu cũng đang sờ voi như thế.

Lúc đầu, mọi thứ trông như phép màu. Với một app vài nghìn dòng, AI nhìn được gần hết, sửa đâu trúng đó. Nhưng hệ thống thật thì lớn dần. Thêm người dùng, thêm dữ liệu, thêm tính năng, thêm tích hợp. Rồi lỗi bắt đầu xuất hiện ở những chỗ không ai ngờ.

Lấy ví dụ trong nghề của mình. AI có thể dựng một bản mẫu game Unity chạy được trong mười phút. Nhưng khi màn chơi có vài trăm đối tượng, có vật lý, có chơi mạng, rồi phải chạy mượt trên một chiếc điện thoại tầm trung, thì game bắt đầu giật từng nhịp vì bộ thu gom rác, nhân vật hai người chơi lệch vị trí nhau, một bản sửa ở hệ thống này làm hỏng hệ thống kia. Người vibe code đưa lỗi cho AI. AI sửa cái vòi. Cái tai hỏng tiếp. Giật gấu vá vai, mỗi lần sửa mò lại chồng thêm một lớp vá lên lớp vá cũ.

Sẽ có người bảo: AI ngày càng giỏi, cửa sổ ngữ cảnh ngày càng rộng, agent tự đọc cả kho mã được rồi, chuyện này sớm muộn sẽ hết. Đúng, giới hạn kỹ thuật sẽ lùi dần. Nhưng có ba thứ không lùi theo.

**Ai định nghĩa thế nào là đúng.** Game nên ưu tiên đồ hoạ hay thời lượng pin? Hệ thống thanh toán nên chậm mà chắc hay nhanh mà thỉnh thoảng phải hoàn tiền? Đây là những đánh đổi. AI có thể liệt kê các lựa chọn, nhưng người chọn phải hiểu cái giá của từng lựa chọn.

**Ai kiểm chứng kết quả.** Người viết Assembly ngày xưa cũng chê người viết C là không hiểu máy chạy thế nào, và tầng trừu tượng mới vẫn thắng. Nhưng trình biên dịch dịch C ra mã máy một cách tất định: cùng đầu vào, cùng đầu ra, đúng mọi lần. AI sinh code theo xác suất, và có thể sai một cách rất tinh vi. Khi tầng bên dưới không tất định, người không hiểu nó sẽ không biết câu trả lời nào là sai.

**Ai chịu trách nhiệm.** Khi hệ thống trừ tiền khách hai lần, AI không ra trước khách hàng xin lỗi. Người ký tên vào sản phẩm phải là người hiểu nó.

Đến lúc ấy, các ông chủ sẽ hiểu ra: thứ họ cần không phải người gõ yêu cầu, mà là người nhìn thấy cả con voi. Người biết hệ thống được ghép từ những mảnh nào, dữ liệu chảy đi đâu, chỗ nào chịu tải, chỗ nào dễ gãy. AI có thể là đôi tay rất nhanh, nhưng vẫn cần một cái đầu biết mình đang xây gì.

## Vạn người bán, trăm người mua

Tục ngữ có câu "trăm người bán, vạn người mua", để tả một cái chợ đông vui. Thị trường phần mềm bây giờ đang đi theo chiều ngược lại.

Khi làm một cái app chỉ mất một buổi chiều, ai cũng làm app. Ứng dụng ghi chú, quản lý chi tiêu, tóm tắt tài liệu, trợ lý AI cho đủ mọi ngành. Mỗi ngày có hàng nghìn sản phẩm mới, nhiều cái giống nhau đến từng nút bấm. Nhưng số người dùng, số tiền, và nhất là số giờ chú ý của mỗi người trong ngày thì không tăng theo. Khi ai cũng là người bán, ai sẽ là người mua?

Thời cơn sốt vàng ở California giữa thế kỷ 19, hàng chục nghìn người đổ về đãi vàng. Phần lớn ra về tay trắng. Người giàu bền vững hơn lại thường là người bán xẻng, bán quần áo, bán đồ ăn cho dân đãi vàng. Ở cơn sốt vibe code, người bán xẻng là các công ty cung cấp mô hình AI, chip và điện toán đám mây. Họ thu tiền dù app của bạn có ai dùng hay không.

Cuối những năm 1990 cũng vậy. Công ty nào gắn chữ ".com" vào tên là được rót vốn. Bong bóng vỡ năm 2000, phần lớn biến mất. Vài công ty sống sót và trở thành những cái tên khổng lồ hôm nay. Thứ giúp họ sống sót không phải là ra mắt nhanh, mà là giải được một vấn đề thật, cho người dùng thật, và đủ sức vận hành khi lớn lên.

Người làm sản phẩm thực dụng sẽ đáp: "Tôi làm một trăm cái, chết chín mươi chín cũng được. Cái nào ra tiền thì lúc đó tôi thuê dev giỏi viết lại." Đó là giá trị thật của vibe code ở giai đoạn đi từ con số không lên con số một. Nhưng chính câu "lúc đó tôi thuê dev" đã cho thấy nghề lập trình không biến mất, nó dời chỗ sang giai đoạn đi từ một lên một trăm. Và trong thực tế, rất nhiều nhóm không có thời gian hay ngân sách để viết lại khi khách hàng thật đã đến. Họ phải sống với đống code ban đầu.

Warren Buffett có câu: "Chỉ khi thuỷ triều rút, bạn mới biết ai đang bơi mà không mặc quần." Cơn sốt nào cũng có lúc hạ nhiệt. Lúc đó, thứ còn giá trị sẽ là những sản phẩm có chiều sâu, và những người đủ hiểu để giữ chúng đứng vững.

## Bài toán ai trả tiền

Có một giai thoại hay được kể về Henry Ford II và lãnh đạo công đoàn Walter Reuther khi đi thăm một nhà máy tự động hoá đầu thập niên 1950. Ford chỉ vào dàn máy và hỏi: "Walter, ông định thu phí công đoàn từ đám máy này thế nào?" Reuther đáp: "Thế còn ông, Henry, ông định bán xe cho chúng thế nào?"

Chuyện có thật hay không thì còn tranh cãi. Nhưng câu hỏi trong đó là thật, và hôm nay nó còn sắc hơn.

Nếu AI giúp một công ty làm ra gấp đôi sản phẩm với một nửa số người, thì nửa còn lại đi đâu? Người mất việc không chỉ mất thu nhập. Họ thôi mua sắm, thôi đóng thuế, có khi còn cần trợ cấp. Họ từ người mua thành gánh nặng của xã hội.

Còn người giữ được việc, giả sử lương có cao hơn, thì một người cũng chỉ ăn ba bữa, ngủ một giường, có hai mươi bốn giờ một ngày. Thu nhập dồn vào ít người hơn thì phần lớn chảy vào tiết kiệm và tài sản, không chảy hết vào mua hàng. Năng suất tăng vọt mà sức mua không theo kịp, thì hàng làm ra để làm gì?

Một nhà kinh tế sẽ phản biện ngay: đừng coi chiếc bánh là cố định. Khi làm phần mềm rẻ đi, nhu cầu sẽ nở ra, những người trước đây không đủ tiền thuê ai viết phần mềm giờ cũng có. Hàng hoá rẻ đi cũng làm tăng sức mua thực tế. Chuyện này có tên hẳn hoi là nghịch lý Jevons: máy hơi nước càng tiết kiệm than, nước Anh lại càng đốt nhiều than hơn.

Mình đồng ý, về lâu dài. Nhưng vấn đề nằm ở độ trễ. Thị trường có thể tự cân bằng lại sau mười hay hai mươi năm. Người mất việc hôm nay thì không sống được bằng điểm cân bằng của hai mươi năm sau. Nếu năng suất do AI tạo ra không được chia lại theo cách nào đó, qua lương, qua thuế, qua giá rẻ đi, qua những công việc mới, thì khoảng trễ ấy sẽ rất đau. Và lịch sử cho thấy nó thường đau thật.

## Nhìn lại những cuộc cách mạng

Vậy cơn bùng nổ AI có phải là một cuộc cách mạng? Thử nhìn lại những lần trước.

**Cách mạng nông nghiệp.** Khoảng mười nghìn năm trước, con người thôi săn bắt hái lượm, chuyển sang trồng trọt và chăn nuôi. Lương thực dư ra, dân số tăng, làng mạc rồi thành thị mọc lên. Nhưng cùng với nó là tư hữu ruộng đất, giai cấp, chiến tranh giành đất. Nhiều nhà nghiên cứu còn cho rằng người nông dân đầu tiên làm việc vất vả hơn và ăn uống kém đa dạng hơn tổ tiên săn bắt của họ. Thành quả lớn, nhưng không chia đều.

**Cách mạng công nghiệp.** Máy hơi nước và nhà máy dệt ở Anh làm năng suất tăng chưa từng thấy. Thợ dệt thủ công mất việc hàng loạt. Những năm 1811 đến 1816, một nhóm thợ lành nghề gọi là Luddite đi đập máy. Họ không ghét máy móc một cách mù quáng, mà phản đối việc chủ xưởng dùng máy để ép lương và phá chuẩn nghề. Nhà nước điều quân đàn áp, đập máy thành tội tử hình. Họ thua. Các nhà sử học kinh tế còn chỉ ra một giai đoạn gần nửa thế kỷ, từ cuối thế kỷ 18 đến khoảng năm 1840, năng suất tăng đều mà lương thực tế của người lao động gần như đứng yên. Phải mất mấy thế hệ, với công đoàn, luật lao động, giáo dục phổ cập, thành quả ấy mới lan tới số đông.

**Máy tính và Internet.** Nửa sau thế kỷ 20, nhiều công việc văn phòng lặp lại biến mất: thư ký đánh máy, nhân viên tổng đài, người tính sổ sách bằng tay. Nhưng nó sinh ra cả một thế giới việc làm mới, trong đó có chính nghề lập trình. Năm 1987, nhà kinh tế Robert Solow còn nhận xét rằng thời đại máy tính hiện diện ở khắp nơi, trừ trong số liệu năng suất. Phải gần mười năm sau, hiệu quả mới thật sự hiện lên.

Ba lần ấy có chung một đường đi:

1. Công nghệ mới làm năng suất tăng vọt.
2. Một nhóm người mất sinh kế, thường rất nhanh.
3. Thành quả ban đầu dồn vào tay số ít người nắm công cụ.
4. Một giai đoạn hỗn loạn, bất mãn, có khi đổ vỡ.
5. Xã hội đặt ra luật chơi mới, nghề mới hình thành, cân bằng mới thành hình.

Bước 5 luôn đến. Nhưng nó đến chậm, và người ở bước 2 thường không đợi được tới bước 5.

Theo thước đo đó, AI có đủ dấu hiệu của một cuộc cách mạng. Nó là công nghệ đa dụng, chạm tới gần như mọi ngành, như điện hay máy hơi nước. Nó thay đổi không chỉ cách làm việc mà cả cách học, cách sáng tạo, cách tin vào thông tin. Có một điểm khác các lần trước: lần này, lao động trí óc, thứ từng được coi là an toàn nhất trước tự động hoá, lại đứng ở tuyến đầu.

Nhưng một cuộc cách mạng được đo bằng việc xã hội thay đổi ra sao, chứ không phải bằng độ ồn ào lúc đầu. Và chúng ta mới đang đứng ở bước 2 và 3.

## Kinh tế, chính trị, văn hoá

Vì thế, AI không chỉ là câu chuyện của dân công nghệ.

**Kinh tế.** Quyền lực đang dồn về những ai nắm ba thứ: mô hình, chip và điện năng. Số công ty đủ sức huấn luyện một mô hình lớn chỉ đếm trên đầu ngón tay. Phần còn lại, từ công ty khởi nghiệp tới người vibe code, đều thuê lại sức mạnh ấy theo tháng. Cái giá của sự tiện lợi là sự phụ thuộc.

**Chính trị.** AI đã thành chuyện quốc gia. Các nước tranh nhau chip, trung tâm dữ liệu, nhân tài, gọi chung là "chủ quyền AI". Luật quản lý luôn chạy sau công nghệ. Những câu hỏi từng nghe như khoa học viễn tưởng giờ được bàn thật: có nên đánh thuế máy móc thay người, có nên trả thu nhập cơ bản cho mọi người dân, ai chịu trách nhiệm khi AI gây hại. Và khi người thất nghiệp đông lên, bất mãn sẽ tìm đường đi vào lá phiếu, như thợ dệt Luddite năm xưa, chỉ là bằng cách khác.

**Văn hoá.** Mạng xã hội ngập nội dung do máy làm, người ta bắt đầu nghi ngờ mọi thứ mình thấy. Niềm tin thành thứ khan hiếm. Cũng vì thế, những gì mang dấu tay con người, có trải nghiệm thật, có người dám ký tên chịu trách nhiệm, lại có giá hơn. Như khi vải dệt máy tràn ngập, khăn thêu tay lại thành đồ quý. Còn trong giáo dục, câu hỏi "học để làm gì khi máy đã biết hết" đang buộc chúng ta nghĩ lại thế nào mới là hiểu biết.

## Mài dao không lỡ công đốn củi

Quay lại với người trong nghề.

Phải nói thẳng: lúc này lập trình viên đang thất thế. Tuyển dụng ít đi, lương bị ép, người mới vào nghề khó tìm chỗ đứng. Và mình không nghĩ thời tuyển dụng ồ ạt sẽ quay lại. Nếu một người biết dẫn dắt AI làm được việc của cả một nhóm, thì số ghế sẽ ít hơn trước, kể cả khi cơn sốt qua đi. "Dev chưa chết" chỉ đúng với những người chịu mài mình sắc hơn, không phải với mặt bằng chung.

Người xưa nói "mài dao không lỡ công đốn củi". Lúc chưa vào rừng được là lúc mài dao. Cụ thể:

**Dùng AI để học, không chỉ để làm.** Đây là thời điểm học nhanh nhất từ trước tới nay. Một mảng kiến thức mới mà ngày xưa mất cả tháng mò tài liệu, giờ có một người thầy kiên nhẫn trả lời cả những câu hỏi ngớ ngẩn nhất. Hãy hỏi AI "tại sao", không chỉ "viết giùm". Đọc kỹ code nó viết, tìm chỗ nó sai. Mỗi lần bắt được AI sai là một lần mình hiểu sâu hơn.

**Làm thật nhiều thứ, và đào thật sâu.** AI kéo chi phí thử nghiệm xuống gần bằng không. Những dự án từng để trong ngăn kéo vì "không có thời gian", giờ làm được. Nhưng đừng dừng ở bản mẫu. Đẩy nó tới lúc phải lo hiệu năng, dữ liệu, bảo mật, vận hành. Đó chính là phần "nhìn thấy cả con voi" mà vibe code không thay được, và là lớp kinh nghiệm không ai lấy đi được.

**Xây quy trình làm việc với AI.** Viết yêu cầu rõ, chia việc nhỏ, có kiểm thử tự động, có bước review, biết khi nào tin và khi nào phải tự kiểm tra. Ngay bài viết này cũng vậy: viết xong, mình nhờ một AI khác đọc phản biện, chỉ ra điểm mù, kiểm lại từng giai thoại lịch sử, rồi mới sửa và đăng. AI không chỉ là cái máy gõ hộ. Dùng có kỷ luật, nó là cả một đội cộng sự.

Rồi ranh giới giữa "dev" và "vibe coder" cũng sẽ mờ đi. Vibe coder nào chịu tìm hiểu hệ thống mình đang làm, sẽ dần thành dev. Dev nào từ chối dùng AI, sẽ dần tụt lại.

## Tái ông thất mã

Ông già ở biên ải mất ngựa, hàng xóm sang chia buồn, ông bảo biết đâu lại là phúc. Ngựa quay về dắt theo ngựa hay, hàng xóm sang mừng, ông bảo biết đâu lại là hoạ. Phúc hoạ xoay vần, khó mà biết trước.

Mình không dám nói chắc tương lai sẽ ra sao. Cơn sốt vibe code có thể là "mất ngựa" của nghề lập trình, cũng có thể là một khúc quanh dài hơn thế. Nhưng có vài điều khá chắc: hệ thống phình to vẫn cần người hiểu nó, sản phẩm muốn sống lâu vẫn cần nền móng, và công ty vẫn cần người biết dẫn dắt AI chứ không chỉ sai khiến nó.

Khi thuỷ triều rút, phần lớn sản phẩm chạy theo phong trào sẽ mắc cạn. Mong là lúc đó, bạn là người đã có nền móng đủ vững.
