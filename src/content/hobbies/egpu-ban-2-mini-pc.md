---
title: eGPU bản 2, gom cả mini PC vào một chỗ
description: Bản trước là dock Aoostar trong hộp mica. Bản này đổi sang bo ADT-Link F9G, nguồn Flex 850W, hộp nhựa container trưng bày giá 240k, và mini PC Aoostar Maco-L gắn thẳng lên thùng để dùng chung gió và giấu cáp OCuLink.
date: 2026-12-22
category: Tự làm
gear: [ASUS Dual RTX 5060 Ti White 16GB, ADT-Link F9G, Nguồn Flex ATX 850W 80 Plus Gold, Aoostar Maco-L (Ryzen 7 H 255 + LPDDR5X 24GB), Hộp nhựa container trưng bày, Quạt 12cm, 2 quạt 4cm, Mạch PWM có cảm biến nhiệt, Nguồn 12V GoodLight, Cầu đấu domino]
tags: [eGPU, DIY, Phần cứng]
cover: ../../assets/uploads/egpu-v2-hoan-thien.jpg
---

Bản đầu tiên là [hộp mica chống bụi](/hobbies/hop-egpu-chong-bui/): card ASUS Dual RTX 5060 Ti nằm trên dock Aoostar, quạt và mạch PWM tự chế, máy chơi là ROG Ally X. Dùng một thời gian, mình thấy cách này không ổn về lâu dài nên làm bản 2.

## Vì sao bỏ ROG Ally X

ROG Ally X nối eGPU qua USB4. USB4 không nối PCIe thẳng với card mà phải đóng gói dữ liệu PCIe để đi qua đường USB4, tới dock mới mở gói ra. Cách này có mấy cái dở:

- **Băng thông hẹp.** Qua USB4, phần dành cho dữ liệu PCIe chỉ khoảng 32 Gbps, thực tế còn thấp hơn.
- **Có độ trễ.** Đi vòng qua USB4 chậm hơn đường PCIe thẳng. Game hay tác vụ nào cần CPU và GPU trao đổi liên tục thì thấy nghẽn rõ rệt.
- **Máy nóng lên đáng kể.** Để nuôi RTX 5060 Ti, chip Z1 Extreme phải chạy xung cao liên tục trong một thân máy nhỏ. Chơi lâu thì CPU nóng hơn hẳn lúc chơi bằng card tích hợp.

Mini PC Aoostar Maco-L có cổng OCuLink, nối thẳng PCIe 4.0 x4 với card, băng thông khoảng 64 Gbps, gần gấp đôi USB4. Qua OCuLink thì hầu như không còn nghẽn. Card phát huy gần hết sức (RTX 5060 Ti vốn chạy PCIe 5.0 x8, nên vẫn hụt một chút), ROG Ally X cũng được nghỉ. Chuyển sang OCuLink cũng không đắt: bo ADT-Link F9G mình mua lúc sale chưa tới 700k.

## Vì sao chọn mini PC thay vì build ITX

Lúc đầu mình cũng tính build một case ITX. Nhưng giữa đợt bão giá, riêng tiền RAM đã đội lên rất nhiều, build ITX lúc này không kinh tế.

Aoostar Maco-L bản R7 là một món hời: chip Ryzen 7 H 255, RAM LPDDR5X-7500 24GB hàn sẵn trên bo, có sẵn cổng OCuLink. Giá chỉ hơn 12 triệu. Build một case ITX cùng cấu hình sẽ đắt hơn nhiều, nhất là khoản RAM DDR5 rời.

## Thay đổi so với bản 1

| | Bản 1 | Bản 2 |
|---|---|---|
| Nối card | Dock Aoostar | Bo ADT-Link F9G |
| Nguồn cho card | Nguồn của dock | Nguồn Flex ATX 850W |
| Vỏ | Hộp mica trưng bày | Hộp nhựa container trưng bày |
| Làm mát | Quạt 12cm + mạch PWM | Quạt 12cm hút vào, 2 quạt 4cm thổi ra, mạch PWM |
| Máy chơi | ROG Ally X (qua USB4) | Mini PC Aoostar Maco-L (qua OCuLink) |

## Linh kiện

- **ADT-Link F9G**: bo chuyển OCuLink sang khe PCIe x16 (chạy băng thông PCIe 4.0 x4). Bo không có nguồn riêng như dock nên phải cắm thêm nguồn rời.
- **Nguồn Flex ATX 850W**: nhỏ nên nhét vừa hộp. Card chỉ ăn khoảng 180W nên 850W là dư. Mình chọn vì đây là nguồn Trung Quốc khá rẻ mà vẫn đạt chuẩn 80 Plus Gold.
- **Aoostar Maco-L bản R7**: mini PC chơi game, gắn thẳng lên vách thùng.
- **ASUS Dual RTX 5060 Ti White 16GB**: giữ lại từ bản trước.
- **Hộp nhựa container trưng bày**: loại hộp mô hình bằng nhựa màu trắng, có sẵn mặt trong suốt, giá 240k.
- **Quạt 12cm, 2 quạt 4cm và mạch PWM có cảm biến nhiệt**: tự tăng giảm tốc độ quạt theo nhiệt độ.
- **Nguồn 12V GoodLight**: lấy từ bản 1 sang, nuôi quạt và mạch PWM.

## Bên trong

![Hộp container mở nắp: card RTX 5060 Ti trắng cắm trên bo ADT-Link F9G, quạt 12cm ở mặt lưng, dây nguồn bó gọn bên phải](../../assets/uploads/egpu-v2-ben-trong.jpg)
*Hộp lúc chưa đóng nắp. Bo F9G nằm dưới đáy, card cắm lên trên, quạt 12cm ở mặt lưng.*

Phần gia công lần này làm kỹ hơn hẳn bản 1. Các lỗ khoét đều được làm sạch, không còn ba via nhựa thừa.

Điện cũng được giấu hết vào trong hộp. Cục nguồn của mini PC nằm trong thùng, đấu chung với nguồn Flex 850W bằng cầu đấu domino.

## Gắn mini PC lên thùng

Thay vì đặt mini PC riêng rồi kéo dây OCuLink sang, mình tháo nắp đáy chiếc Maco-L và gắn thẳng lên vách thùng. Vách bằng nhựa nên dễ cắt một lỗ vừa đúng phần mặt đáy máy áp vào.

![Lỗ khoét trên vách thùng, nhìn thấy nhãn nguồn Flex bên dưới; tay cầm cáp OCuLink bọc lưới và một đầu jack DC](../../assets/uploads/egpu-v2-lo-cap.jpg)
*Lỗ khoét trên vách thùng, chỗ mini PC sẽ áp vào. Cáp OCuLink và dây nguồn DC đi qua lỗ này.*

Cách gắn này được hai việc:

- **Tản nhiệt**: mặt đáy máy hở vào trong thùng, nên mini PC dùng chung được luồng gió mát bên trong.
- **Giấu dây**: cáp OCuLink đi thẳng từ mini PC vào bo F9G bên trong thùng, không đoạn nào lộ ra ngoài. OCuLink không cắm nóng được như USB4, nên gắn cố định một chỗ như vậy lại hợp.

![Đầu cáp OCuLink cắm vào bo F9G, nhìn qua khe phía trên card](../../assets/uploads/egpu-v2-cap-oculink.jpg)
*Đầu cáp OCuLink cắm vào bo F9G, chụp qua khe phía trên card.*

## Đường gió

Gió đi từ dưới lên:

1. Quạt 12cm ở mặt lưng hút gió mát vào, thổi từ dưới lên qua card.
2. Phía trên có 2 quạt 4cm hút gió nóng ra ngoài. Khí nóng vốn tự bay lên, nên chỉ cần hai quạt nhỏ hỗ trợ là đủ thoát khỏi thùng.
3. Quạt sò bên trong Maco-L cũng hút gió từ trong thùng đi qua máy rồi thổi ra ngoài, tạo thêm một luồng thoát khí phụ cùng với 2 quạt 4cm.

Cảm biến nhiệt đặt đúng chỗ đáy Maco-L áp vào hộp. Khu vực này nóng lên thì mạch PWM tăng gió vào, nên khí đi vào mini PC lúc nào cũng mát.

Mạch đặt ngưỡng như sau:

- **28°C**: quạt bắt đầu quay. Mình thử chỉnh tay nhiều lần mới chốt được mức này. Ở ngưỡng này quạt chạy chậm và đều, không bị tắt mở liên tục.
- **45°C**: quạt quay tối đa. Thực tế chưa bao giờ chạm mức này. Chơi game nặng, nhiệt độ ở chỗ đặt cảm biến cũng chỉ khoảng 36–37°C.

## Hoàn thiện

![Bộ eGPU bản 2 hoàn thiện: hộp container trắng có mặt trong suốt nhìn thấy card, mini PC Aoostar gắn bên hông, bên dưới là hộp ổ cứng nhiều khay](../../assets/uploads/egpu-v2-hoan-thien.jpg)
*Đóng nắp xong. Mini PC gắn bên hông thùng, bên dưới là hộp ổ cứng.*

Card nằm sau mặt trong suốt vẫn lộ rõ, mini PC gắn ngay bên hông, không lộ sợi cáp OCuLink nào. Cả bộ máy chơi game giờ gom gọn vào một chỗ trên bàn. Chơi game nặng, trong thùng vẫn mát.

Phần mềm bật tắt eGPU, chọn card cho từng game và xem OSD vẫn là [GPU Toggle Tools](/projects/gpu-toggle-tools/) mình tự viết.
