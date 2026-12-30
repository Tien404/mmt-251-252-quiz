window.QUIZ_DATA = [
  {
    "id": "intro-1",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 1,
    "semester": "HK252",
    "stemHtml": "The total time from when a client sends a small packet until it receives the corresponding reply from the server is called what?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Round-Trip Time.",
      "B": "Queueing Delay.",
      "C": "Propagation Delay.",
      "D": "Transmission Delay."
    },
    "answer": "A",
    "explanation": "<strong>Round-Trip Time (RTT)</strong> là tổng thời gian kể từ lúc client gửi một gói tin nhỏ đến server cho đến khi nhận lại gói phản hồi tương ứng. Các phương án còn lại là các thành phần của độ trễ tại nút (<em>nodal delay</em>): <strong>Queueing Delay</strong> (độ trễ hàng đợi), <strong>Propagation Delay</strong> (độ trễ lan truyền một chiều $d/s$) và <strong>Transmission Delay</strong> (độ trễ truyền gói $L/R$)."
  },
  {
    "id": "intro-2",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 2,
    "semester": "HK252",
    "stemHtml": "A file is sent over multiple links in series. The throughput of the entire path, and thus the time to finish transferring the file, is determined by which link?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "The first link from the sender.",
      "B": "The link with the highest rate on the path.",
      "C": "The bottleneck link, i.e., the link with the lowest rate on the path.",
      "D": "The last link connected to the receiver."
    },
    "answer": "C",
    "explanation": "Khi truyền dữ liệu nối tiếp qua nhiều liên kết (không có lưu lượng cạnh tranh), thông lượng (<em>throughput</em>) của cả tuyến bị giới hạn bởi liên kết có tốc độ thấp nhất — gọi là <strong>bottleneck link</strong> (liên kết cổ chai): $$\\text{Throughput} = \\min\\{R_1, R_2, \\dots, R_N\\}$$ Do đó, thời gian hoàn tất truyền file kích thước $F$ xấp xỉ $F / R_{\\min}$."
  },
  {
    "id": "intro-3",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 3,
    "semester": "HK252",
    "stemHtml": "$F$ bits must be sent from A to B. The data is divided into segments of $S$ bits, each prepended with an 80-bit header, over a link of rate $R$ bps. Which expression gives the total transmission delay?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "$F/R$",
      "B": "$F(S+80)/(RS)$",
      "C": "$(F+80)/R$",
      "D": "$(S+80)/R$"
    },
    "answer": "B",
    "explanation": "Chia file $F$ bit thành các segment $S$ bit, mỗi segment gắn thêm header $80$ bit:<br><ul><li>Số gói tin (segments): $N = F/S$ (giả sử $F$ chia hết cho $S$).</li><li>Kích thước mỗi gói tin: $L = S + 80$ bit.</li><li>Tổng số bit cần đẩy lên đường truyền: $N \\cdot L = \\dfrac{F(S+80)}{S}$.</li><li>Tổng độ trễ truyền (<em>transmission delay</em>) trên liên kết tốc độ $R$ bps: $$d_{\\text{trans, total}} = \\frac{F}{S} \\cdot \\frac{S+80}{R} = \\frac{F(S+80)}{RS}$$</li></ul><strong>A</strong> bỏ qua phần header, <strong>C</strong> chỉ cộng 1 header cho toàn file, còn <strong>D</strong> chỉ là độ trễ truyền của đúng 1 gói tin."
  },
  {
    "id": "intro-4",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 4,
    "semester": "HK252",
    "stemHtml": "A typical router fully implements the functions of which layers in the Internet protocol stack?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Physical and Link layers only.",
      "B": "Physical, Link, and Network layers.",
      "C": "All five layers: Physical, Link, Network, Transport, and Application.",
      "D": "Network and Transport layers only."
    },
    "answer": "B",
    "explanation": "Trong kiến trúc phân tầng Internet (<em>Internet protocol stack</em>): <strong>router</strong> triển khai đầy đủ 3 tầng dưới gồm <strong>Physical</strong>, <strong>Link</strong> và <strong>Network (IP)</strong> để chuyển tiếp gói tin (<em>forwarding</em>) và định tuyến (<em>routing</em>). Trong khi đó, link-layer switch chỉ triển khai 2 tầng (Physical, Link), còn thiết bị đầu cuối (<em>end system / host</em>) triển khai cả 5 tầng."
  },
  {
    "id": "intro-5",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 5,
    "semester": "HK252",
    "stemHtml": "Several large companies build their own private network infrastructure connecting their data centers and connect directly to access ISPs to deliver content to end users. What is this component of the Internet structure called?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Tier-1 ISP",
      "B": "Internet Exchange Point (IXP)",
      "C": "Local ISP",
      "D": "Content provider network"
    },
    "answer": "D",
    "explanation": "<strong>Content provider network</strong> (mạng của nhà cung cấp nội dung, ví dụ Google, Meta, Netflix) là mạng riêng kết nối các trung tâm dữ liệu (<em>data centers</em>) và thường kết nối trực tiếp với <em>access ISPs</em> hoặc <em>IXP</em> nhằm đưa nội dung đến gần người dùng cuối và giảm chi phí/băng thông đi qua các Tier-1 ISP. <strong>Tier-1 ISP</strong> là nhà mạng lõi cấp toàn cầu, còn <strong>IXP</strong> (<em>Internet Exchange Point</em>) là điểm trung chuyển ngang hàng giữa nhiều ISP."
  },
  {
    "id": "intro-6",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 6,
    "semester": "HK252",
    "stemHtml": "A packet of length $L$ travels from source to destination across one intermediate store-and-forward node; the two links have rates $R_1$ and $R_2$. Neglecting all other delay components, what is the total nodal delay?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "$L/(R_1+R_2)$",
      "B": "$L/R_1 + L/R_2$",
      "C": "$(R_1+R_2)/L$",
      "D": "$2L/(R_1+R_2)$"
    },
    "answer": "B",
    "explanation": "Theo cơ chế <em>store-and-forward</em>, nút trung gian phải nhận đủ toàn bộ $L$ bit từ liên kết 1 rồi mới bắt đầu đẩy gói tin ra liên kết 2. Bỏ qua các thành phần trễ khác (processing, queueing, propagation):<br><ul><li>Độ trễ truyền qua liên kết 1: $L/R_1$.</li><li>Độ trễ truyền qua liên kết 2: $L/R_2$.</li><li>Tổng độ trễ: $d_{\\text{total}} = L/R_1 + L/R_2$.</li></ul><em>Lưu ý thuật ngữ:</em> đề dùng cụm \"total nodal delay\" nhưng theo giả thiết bỏ qua các trễ khác thì đây chính là tổng <em>transmission delay</em> qua hai chặng liên kết."
  },
  {
    "id": "intro-7",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 7,
    "semester": "HK252",
    "stemHtml": "Regional ISPs must purchase transit service from a group of providers at the top of the Internet hierarchy that have global reach and do not pay anyone for transit. What is this group called?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Tier-1 ISP",
      "B": "Internet Exchange Point (IXP)",
      "C": "Access network",
      "D": "Content provider"
    },
    "answer": "A",
    "explanation": "<strong>Tier-1 ISP</strong> (nhà cung cấp dịch vụ quá cảnh toàn cầu — <em>global transit provider</em>) nằm ở đỉnh phân cấp Internet: họ có mạng phủ toàn cầu, kết nối ngang hàng (<em>peering</em>) trực tiếp với nhau và <strong>không phải trả phí transit</strong> cho bất kỳ nhà mạng nào khác. Các <em>regional ISP</em> phải mua dịch vụ transit từ Tier-1 ISP để vươn tới toàn Internet."
  },
  {
    "id": "intro-8",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 8,
    "semester": "HK252",
    "stemHtml": "Hosts running applications reside at the network edge. In a wireless access network, how is a host connected to the rest of the Internet?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Via a wireless link to a base station, which in turn connects to the service provider's network.",
      "B": "Via twisted-pair copper cable connected directly to a Tier-1 ISP core router.",
      "C": "Via optical fiber running directly from the host to the destination server.",
      "D": "Via a Layer-2 switch located at an Internet Exchange Point."
    },
    "answer": "A",
    "explanation": "Trong <strong>wireless access network</strong> (mạng truy nhập không dây như Wi-Fi LAN hoặc mạng di động 4G/5G), thiết bị đầu cuối (<em>host</em>) kết nối qua đường truyền vô tuyến tới một <strong>trạm gốc</strong> (<em>base station</em>: access point hoặc cell tower), và trạm gốc này mới nối vào mạng có dây của nhà cung cấp dịch vụ để ra Internet. Các phương án còn lại mô tả kết nối trực tiếp phi thực tế tới lõi Tier-1, server đích hoặc IXP."
  },
  {
    "id": "intro-9",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 9,
    "semester": "HK252",
    "stemHtml": "Packets arrive at a router's output port faster than the link can transmit them. What happens at the output buffer?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Packets must queue in the buffer, incurring queueing delay, and are dropped when the buffer is full.",
      "B": "Packets are returned to the input port to wait for reprocessing.",
      "C": "The router automatically increases the output link's rate to match.",
      "D": "Packets are forwarded to any arbitrary idle output port."
    },
    "answer": "A",
    "explanation": "Khi tốc độ gói tin đến cổng ra (<em>output port</em>) vượt quá tốc độ truyền của liên kết ra, các gói tin phải xếp hàng chờ trong <strong>output buffer</strong>, gây ra <strong>queueing delay</strong> (độ trễ hàng đợi). Vì bộ đệm có dung lượng hữu hạn, khi bộ đệm đầy thì các gói tin đến sau sẽ bị hủy bỏ (<strong>packet loss</strong>)."
  },
  {
    "id": "intro-10",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 10,
    "semester": "HK252",
    "stemHtml": "A path consists of three links with rates 500 Mbps, 50 Mbps, and 100 Mbps, respectively. What is the maximum throughput achievable on this path?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "500 Mbps",
      "B": "100 Mbps",
      "C": "50 Mbps",
      "D": "650 Mbps"
    },
    "answer": "C",
    "explanation": "Thông lượng tối đa của tuyến gồm các liên kết nối tiếp bằng tốc độ của liên kết cổ chai (<em>bottleneck link</em>): $$\\text{Throughput} = \\min\\{500, 50, 100\\} = 50\\text{ Mbps}$$ Không cộng dồn tốc độ các liên kết (650 Mbps là sai) và không thể vượt quá liên kết chậm nhất (50 Mbps)."
  },
  {
    "id": "intro-11",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 11,
    "semester": "HK252",
    "stemHtml": "Let the traffic intensity of a link be $La/R$. What happens as this value approaches 1?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Queueing delay grows rapidly and approaches infinity because the link is near saturation.",
      "B": "Queueing delay gradually decreases to 0 because packets are served continuously.",
      "C": "Propagation delay increases proportionally with traffic intensity.",
      "D": "The link automatically increases its transmission rate to lower the traffic intensity."
    },
    "answer": "A",
    "explanation": "Cường độ lưu lượng (<em>traffic intensity</em>) được định nghĩa là $La/R$, với $L$ là độ dài gói tin (bit), $a$ là tốc độ gói đến trung bình (gói/s) và $R$ là tốc độ truyền (bps). Khi $La/R \\to 1^-$, liên kết tiệm cận bão hòa nên <strong>queueing delay tăng vọt theo hàm phi tuyến và tiến tới vô cùng</strong>. Lưu ý rằng <em>propagation delay</em> ($d/s$) không phụ thuộc vào $La/R$ hay $R$."
  },
  {
    "id": "intro-12",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 12,
    "semester": "HK252",
    "stemHtml": "How is Round-Trip Time (RTT) defined?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "The time from sending a small packet until receiving the corresponding reply back.",
      "B": "The time required to push all of a packet's bits onto the link.",
      "C": "The time for a signal to propagate one way from one end of the link to the other.",
      "D": "The time a packet waits in the queue at a router's output buffer."
    },
    "answer": "A",
    "explanation": "<strong>Round-Trip Time (RTT)</strong> là thời gian từ lúc gửi một gói tin nhỏ đến lúc nhận được gói phản hồi tương ứng quay về (hai chiều). Đối chiếu các định nghĩa còn lại: <strong>B</strong> là <em>transmission delay</em> ($L/R$), <strong>C</strong> là <em>propagation delay</em> một chiều ($d/s$), và <strong>D</strong> là <em>queueing delay</em>."
  },
  {
    "id": "intro-13",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 13,
    "semester": "HK252",
    "stemHtml": "OSPF allows authentication of routing messages exchanged between neighboring routers. Which hash function is commonly used for this purpose?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "CRC-32",
      "B": "MD5",
      "C": "RSA",
      "D": "AES"
    },
    "answer": "B",
    "explanation": "Theo Kurose & Ross 9e, <strong>OSPF</strong> hỗ trợ xác thực thông điệp định tuyến giữa các router láng giềng bằng hàm băm mật mã <strong>MD5</strong> (dùng kèm khóa bí mật chia sẻ giữa các router; thực tế hiện đại có thể nâng lên SHA). Loại trừ: <strong>CRC-32</strong> chỉ là mã kiểm tra lỗi đường truyền (không chống giả mạo có chủ đích), <strong>RSA</strong> là mã hóa khóa công khai và <strong>AES</strong> là mã hóa đối xứng."
  },
  {
    "id": "intro-14",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 14,
    "semester": "HK252",
    "stemHtml": "To generate and verify an HMAC, the sender and receiver must share a secret bit string. What role does this secret string play?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "It is a pre-shared symmetric key between the two parties.",
      "B": "It is the receiver's public key, which anyone can know.",
      "C": "It is the sender's private key, which the receiver does not need to know.",
      "D": "It is the hash value of the original message."
    },
    "answer": "A",
    "explanation": "Để tạo và kiểm tra <strong>HMAC</strong> (<em>Hash-based Message Authentication Code</em>), bên gửi và bên nhận phải chia sẻ trước một chuỗi bit bí mật $s$ đóng vai trò là <strong>khóa đối xứng chia sẻ trước</strong> (<em>pre-shared symmetric key</em>). Cả hai bên dùng chung khóa này kết hợp với hàm băm mật mã để bảo đảm tính toàn vẹn (<em>message integrity</em>) và xác thực nguồn gửi (<em>origin authentication</em>)."
  },
  {
    "id": "intro-15",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 15,
    "semester": "HK252",
    "stemHtml": "In cryptography, encryption algorithms are generally public. What factor determines whether a ciphertext can be decrypted?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "The key used for encryption and decryption",
      "B": "The length of the plaintext",
      "C": "The transport-layer protocol used",
      "D": "The link rate between the two parties"
    },
    "answer": "A",
    "explanation": "Theo <em>nguyên lý Kerckhoffs</em> trong mật mã học, các thuật toán mã hóa (như AES, RSA) thường được công khai rộng rãi để kiểm định tính an toàn. Yếu tố quyết định việc có thể giải mã bản mã (<em>ciphertext</em>) hay không chính là <strong>khóa</strong> (<em>key</em>) được giữ bí mật (khóa chung trong mã hóa đối xứng, hoặc khóa riêng trong mã hóa khóa công khai)."
  },
  {
    "id": "intro-16",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 16,
    "semester": "HK252",
    "stemHtml": "When digitally signing a long message using RSA, what is the proper and efficient approach?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Hash the message to obtain a short fixed-length string, then sign the hash value with the private key.",
      "B": "Sign the entire message directly using a pre-shared symmetric key.",
      "C": "Sign the entire message directly using the receiver's public key.",
      "D": "Sign only the message header to save computation time."
    },
    "answer": "A",
    "explanation": "Thuật toán <strong>RSA</strong> (<em>public-key cryptography</em>) có chi phí tính toán rất lớn với thông điệp dài. Do đó, cách đúng và hiệu quả để tạo <strong>chữ ký số</strong> (<em>digital signature</em>) là <strong>băm thông điệp</strong> thành chuỗi ngắn có độ dài cố định $H(m)$ (<em>message digest</em>), rồi ký lên giá trị băm đó bằng <strong>khóa riêng</strong> (<em>private key</em>) $K_A^-$ của người gửi. B sai vì dùng khóa đối xứng (thiếu tính chống chối bỏ), C sai vì khóa công khai của người nhận dùng để mã hóa bảo mật chứ không phải để ký."
  },
  {
    "id": "intro-17",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 17,
    "semester": "HK252",
    "stemHtml": "An attacker repeatedly sends a large number of TCP segments with the SYN flag to a server without ever completing the three-way handshake, exhausting server resources and preventing it from serving legitimate users. What type of attack is this?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "IP spoofing",
      "B": "SYN flooding DoS attack",
      "C": "Packet sniffing",
      "D": "Man-in-the-middle"
    },
    "answer": "B",
    "explanation": "<strong>SYN flooding</strong> là một dạng tấn công từ chối dịch vụ (<strong>DoS attack</strong>) nhắm vào bắt tay ba bước (<em>three-way handshake</em>) của TCP: kẻ tấn công liên tục gửi hàng loạt TCP segment có cờ <code>SYN</code> mà không gửi <code>ACK</code> hoàn tất, làm cạn kiệt bộ nhớ/bảng trạng thái kết nối nửa mở của server. (Cơ chế phòng thủ phổ biến là <em>SYN cookies</em>.)"
  },
  {
    "id": "intro-18",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 18,
    "semester": "HK252",
    "stemHtml": "A file is transferred from source to destination across a series of links with different rates. Which link primarily determines the total time to finish transferring the file?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "The link closest to the sender.",
      "B": "The link with the lowest transmission rate on the path.",
      "C": "The link with the highest transmission rate.",
      "D": "The link closest to the receiver."
    },
    "answer": "B",
    "explanation": "Tương tự câu 2, trên một chuỗi liên kết nối tiếp, liên kết có tốc độ truyền thấp nhất (<strong>bottleneck link</strong>) giới hạn thông lượng toàn tuyến ($\\text{Throughput} = \\min_i R_i$), và do đó quyết định chủ yếu tổng thời gian hoàn tất truyền file ($\\approx F / R_{\\min}$)."
  },
  {
    "id": "intro-19",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 19,
    "semester": "HK252",
    "stemHtml": "An $L$-bit packet travels from source to destination across one store-and-forward switch; the two links have rates $R_1$ and $R_2$, respectively. Neglecting queueing, propagation, and processing delays, what is the total transmission delay?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "$L/(R_1+R_2)$.",
      "B": "$L/R_1 + L/R_2$.",
      "C": "$(R_1+R_2)/L$.",
      "D": "$2L/(R_1+R_2)$."
    },
    "answer": "B",
    "explanation": "Gói tin kích thước $L$ bit đi qua 1 switch <em>store-and-forward</em> (tức là 2 chặng liên kết có tốc độ $R_1$ và $R_2$):<br><ul><li>Chặng 1 (nguồn → switch): $d_1 = L/R_1$.</li><li>Switch nhận đủ toàn bộ gói tin rồi mới chuyển tiếp.</li><li>Chặng 2 (switch → đích): $d_2 = L/R_2$.</li></ul>Bỏ qua trễ hàng đợi, lan truyền và xử lý, tổng độ trễ truyền là: $d_{\\text{total}} = L/R_1 + L/R_2$."
  },
  {
    "id": "intro-20",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 20,
    "semester": "HK252",
    "stemHtml": "An $F$-bit file is sent from A to B across three links and two switches. The file is divided into segments of $S$ bits, each prepended with a 100-bit header. Each link has rate $R$ bps; neglect propagation delay. Which expression represents the file transmission delay?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "$F/R$.",
      "B": "$(S+100)/R$.",
      "C": "$F(S+100)/(RS)$.",
      "D": "$(F+100)/R$."
    },
    "answer": "C",
    "explanation": "Chia file $F$ bit thành $F/S$ gói tin, mỗi gói có độ dài $S + 100$ bit (gồm payload và header). Khi truyền qua 3 liên kết tốc độ $R$ bps (2 switch <em>store-and-forward</em>) có <strong>pipelining</strong>:<br><ul><li>Thời gian truyền 1 gói trên 1 liên kết: $\\dfrac{S+100}{R}$.</li><li>Thời gian nguồn đẩy hết $F/S$ gói lên liên kết đầu: $\\dfrac{F}{S} \\cdot \\dfrac{S+100}{R} = \\dfrac{F(S+100)}{RS}$.</li><li>Cộng thêm độ trễ nạp ống (2 chặng còn lại cho gói cuối cùng): $2 \\cdot \\dfrac{S+100}{R}$.</li></ul>Do đó, tổng độ trễ chính xác là: $$d_{\\text{total}} = \\left(\\frac{F}{S} + 2\\right)\\frac{S+100}{R} = \\frac{F(S+100)}{RS} + \\frac{2(S+100)}{R}$$ Khi $F \\gg S$, số hạng $2(S+100)/R$ không đáng kể nên biểu thức xấp xỉ <strong>C</strong>: $\\dfrac{F(S+100)}{RS}$.",
    "sourceNoteVi": "Đáp án gốc ghi <strong>C</strong> ($F(S+100)/(RS)$). Với 3 liên kết (2 switch store-and-forward) có pipelining, tổng thời gian truyền chính xác là $(F/S + 2)(S+100)/R = F(S+100)/(RS) + 2(S+100)/R$, chỉ xấp xỉ về <strong>C</strong> khi bỏ qua số hạng pipeline fill ($F \\gg S$)."
  },
  {
    "id": "intro-21",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 21,
    "semester": "HK252",
    "stemHtml": "Directly signing a large document with RSA is computationally expensive. In practice, how is a digital signature created more efficiently?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Sign the entire document with a shared symmetric key.",
      "B": "Sign only the beginning of the document to reduce computation.",
      "C": "Compress the document before passing it into the RSA algorithm.",
      "D": "Compute the hash value of the document and sign that hash value."
    },
    "answer": "D",
    "explanation": "Vì ký trực tiếp bằng RSA lên toàn bộ tài liệu lớn tốn rất nhiều phép tính lũy thừa modulo, thực tế người ta áp dụng mô hình <strong>hash-then-sign</strong>: tính giá trị băm (<em>message digest</em>) ngắn, cố định của tài liệu rồi ký số lên giá trị băm đó bằng khóa riêng. Cách này vừa nhanh vừa vẫn bảo vệ toàn vẹn toàn bộ nội dung tài liệu."
  },
  {
    "id": "intro-22",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 22,
    "semester": "HK251",
    "stemHtml": "Which of the following characteristics accurately describes symmetric encryption?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Uses two different keys for encryption and decryption.",
      "B": "The encryption key is publicly known to all users.",
      "C": "The same key is used for encryption and decryption and must be kept secret.",
      "D": "No key is required during the encryption process."
    },
    "answer": "C",
    "explanation": "Trong <strong>mã hóa đối xứng</strong> (<em>symmetric-key encryption</em>), người gửi và người nhận dùng <strong>chung một khóa duy nhất</strong> ($K$) cho cả quá trình mã hóa và giải mã, và khóa này bắt buộc phải được giữ bí mật giữa hai bên. (Các phương án A và B là đặc điểm của mã hóa khóa công khai / bất đối xứng.)"
  },
  {
    "id": "intro-23",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 23,
    "semester": "HK251",
    "stemHtml": "In information security, what does the confidentiality property ensure?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Data is not altered during transmission.",
      "B": "The sender's identity is verified.",
      "C": "Only authorized parties can read and understand the data.",
      "D": "The system remains available to serve users."
    },
    "answer": "C",
    "explanation": "<strong>Confidentiality</strong> (tính bí mật / bảo mật) đảm bảo rằng chỉ các bên được ủy quyền (người gửi và người nhận hợp lệ) mới có thể đọc và hiểu nội dung dữ liệu, thường đạt được bằng mã hóa. Đối chiếu: <strong>A</strong> là <em>message integrity</em> (toàn vẹn), <strong>B</strong> là <em>authentication</em> (xác thực), <strong>D</strong> là <em>availability</em> (sẵn sàng)."
  },
  {
    "id": "intro-24",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 24,
    "semester": "HK251",
    "stemHtml": "Which security property ensures that the contents of a message can be read only by the legitimate sender and receiver?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Integrity.",
      "B": "Authentication.",
      "C": "Confidentiality / End-to-End Encryption.",
      "D": "Availability."
    },
    "answer": "C",
    "explanation": "Thuộc tính đảm bảo chỉ người gửi và người nhận hợp pháp mới đọc được nội dung thông điệp là <strong>Confidentiality / End-to-End Encryption</strong> (tính bí mật / mã hóa đầu-cuối). Các thuộc tính khác bảo vệ khía cạnh riêng: <em>Integrity</em> chống sửa đổi, <em>Authentication</em> xác nhận danh tính và <em>Availability</em> chống gián đoạn dịch vụ."
  },
  {
    "id": "intro-25",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 25,
    "semester": "HK251",
    "stemHtml": "Using a private key to generate a digital signature primarily provides which security properties?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Routing and Forwarding.",
      "B": "Fragmentation and Reassembly.",
      "C": "Authentication and Non-repudiation.",
      "D": "Encryption and Multiplexing."
    },
    "answer": "C",
    "explanation": "Dùng <strong>khóa riêng</strong> (<em>private key</em>) để ký số cung cấp chủ yếu hai thuộc tính: <strong>Authentication</strong> (xác thực — chứng minh đúng chủ sở hữu khóa riêng đã ký, kiểm chứng được bằng khóa công khai) và <strong>Non-repudiation</strong> (tính chống chối bỏ — người ký không thể phủ nhận đã tạo ra chữ ký đó). (Ngoài ra chữ ký số trên giá trị băm còn đảm bảo tính toàn vẹn thông điệp.)"
  },
  {
    "id": "intro-26",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 26,
    "semester": "HK251",
    "stemHtml": "When does a hash function $H$ have the collision resistance property?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "It is computationally infeasible to find $x$ given $H(x)$.",
      "B": "It is computationally infeasible to find $y \\neq x$ such that $H(y)$ equals a given hash value.",
      "C": "It is computationally infeasible to find two distinct values $x \\neq y$ such that $H(x) = H(y)$.",
      "D": "The secret key cannot be recovered from the encrypted data."
    },
    "answer": "C",
    "explanation": "Cần phân biệt rõ 3 tính chất của hàm băm mật mã $H$:<br><ul><li><strong>A</strong> — <em>Preimage resistance</em> (kháng tiền ảnh): cho $H(x)$, khó tìm lại $x$.</li><li><strong>B</strong> — <em>Second-preimage resistance</em> (kháng tiền ảnh thứ hai / kháng va chạm yếu): cho trước $x$, khó tìm $y \\neq x$ sao cho $H(y) = H(x)$.</li><li><strong>C</strong> — <strong>Collision resistance</strong> (kháng va chạm / kháng va chạm mạnh): khó tìm <em>bất kỳ cặp</em> hai giá trị khác nhau $x \\neq y$ sao cho $H(x) = H(y)$.</li></ul>Do đó đáp án đúng là <strong>C</strong>."
  },
  {
    "id": "intro-27",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 27,
    "semester": "HK251",
    "stemHtml": "In symmetric encryption, what characterizes the keys used at the sender and receiver?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "The two keys are completely independent of each other.",
      "B": "The sender uses a public key while the receiver uses a private key.",
      "C": "Both parties use the same secret key for encryption and decryption.",
      "D": "The decryption key is automatically generated from the receiver's IP address."
    },
    "answer": "C",
    "explanation": "Đặc trưng cốt lõi của <strong>mã hóa đối xứng</strong> (<em>symmetric-key encryption</em>) là bên gửi và bên nhận cùng sử dụng <strong>một khóa bí mật giống nhau</strong> ($K$) cho cả việc mã hóa và giải mã. Phương án B mô tả mã hóa khóa công khai (<em>public-key encryption</em>)."
  },
  {
    "id": "intro-28",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 28,
    "semester": "HK251",
    "stemHtml": "Consider the following statements about the Internet and computer networks. How many statements are true?",
    "statements": [
      "A host in Vietnam accesses a server located in the US: packets may take different paths and arrive out of order because the Internet core uses connectionless packet switching.",
      "A packet of size $L = 8000$ bytes is transmitted over a link of rate $R = 100$ Mbps. The transmission delay is $0.64$ ms.",
      "A packet of size 1000 bytes is sent at rate $R = 1$ Mbps over a link of length 2500 km with propagation speed $2.5 \\times 10^8$ m/s. Then $d_{\\text{trans}} = 8$ ms and $d_{\\text{prop}} = 10$ ms; if $R$ is increased to 10 Mbps, then $d_{\\text{prop}}$ drops to 1 ms."
    ],
    "postStemHtml": "",
    "options": {
      "A": "0",
      "B": "1",
      "C": "2",
      "D": "3"
    },
    "answer": "C",
    "explanation": "Xét từng phát biểu:<br><ul><li><strong>(a) Đúng:</strong> Lõi Internet dùng chuyển mạch gói không kết nối (<em>connectionless packet switching</em> / datagram); các gói tin có thể đi theo các đường khác nhau và đến đích không đúng thứ tự.</li><li><strong>(b) Đúng:</strong> Đổi $L = 8000\\text{ bytes} = 8000 \\times 8 = 64\\,000\\text{ bit}$. Độ trễ truyền là $d_{\\text{trans}} = \\dfrac{L}{R} = \\dfrac{64\\,000}{100 \\times 10^6} = 0.00064\\text{ s} = 0.64\\text{ ms}$.</li><li><strong>(c) Sai:</strong> Ban đầu $d_{\\text{trans}} = \\dfrac{1000 \\times 8}{10^6} = 8\\text{ ms}$ và $d_{\\text{prop}} = \\dfrac{2500 \\times 10^3}{2.5 \\times 10^8} = 10\\text{ ms}$ đều đúng. Nhưng khi tăng $R$ lên 10 Mbps thì chỉ $d_{\\text{trans}}$ giảm còn $0.8\\text{ ms}$, còn <strong>$d_{\\text{prop}} = d/s$ không đổi (vẫn là 10 ms)</strong> vì không phụ thuộc tốc độ truyền $R$.</li></ul>Có <strong>2</strong> phát biểu đúng (a, b) → chọn <strong>C</strong>."
  },
  {
    "id": "intro-29",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 29,
    "semester": "HK251",
    "stemHtml": "A packet travels from host A to host B along the following path: \\[ \\text{A} \\rightarrow \\text{Hub} \\rightarrow \\text{Ethernet Switch} \\rightarrow \\text{Router R1} \\rightarrow \\text{Router R2} \\rightarrow \\text{Router R3} \\rightarrow \\text{Ethernet Switch} \\rightarrow \\text{B} \\] Along this path, how many devices implement the IP (Network) layer and how many implement the Link layer?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "5 IP-layer devices — 8 Link-layer devices",
      "B": "5 IP-layer devices — 7 Link-layer devices",
      "C": "3 IP-layer devices — 7 Link-layer devices",
      "D": "8 IP-layer devices — 8 Link-layer devices"
    },
    "answer": "B",
    "explanation": "Phân loại 8 thiết bị trên đường truyền theo tầng cao nhất mà thiết bị xử lý:<br><ul><li><strong>Host A, B</strong> (2 thiết bị): triển khai cả 5 tầng → có IP và Link.</li><li><strong>Router R1, R2, R3</strong> (3 thiết bị): triển khai 3 tầng (Physical, Link, Network) → có IP và Link.</li><li><strong>Ethernet Switch</strong> (2 thiết bị): triển khai 2 tầng (Physical, Link) → chỉ có Link.</li><li><strong>Hub</strong> (1 thiết bị): chỉ hoạt động ở tầng Physical → không có IP lẫn Link.</li></ul>Tổng hợp: <strong>5 thiết bị tầng IP</strong> (A, R1, R2, R3, B) và <strong>7 thiết bị tầng Link</strong> (trừ Hub) → chọn <strong>B</strong>."
  },
  {
    "id": "intro-30",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 30,
    "semester": "HK251",
    "stemHtml": "Consider the following statements about aspects of network security:",
    "statements": [
      "Confidentiality ensures that only the intended sender and receiver can understand the message content, typically achieved via encryption.",
      "Authentication ensures that a message is not altered in transit without being detected.",
      "Message integrity requires the sender and receiver to confirm each other's identity before exchanging data.",
      "Access and availability ensure that services remain usable by legitimate users and are threatened by DoS/DDoS attacks.",
      "An encrypted communication channel automatically guarantees both integrity and authentication."
    ],
    "postStemHtml": "The number of true statements is:",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "B",
    "explanation": "Xét từng phát biểu về an toàn mạng:<br><ul><li><strong>(a) Đúng:</strong> <em>Confidentiality</em> đảm bảo chỉ người gửi và người nhận hợp lệ hiểu nội dung, thường dùng mã hóa.</li><li><strong>(b) Sai:</strong> Phát biểu này đang mô tả <em>message integrity</em> (toàn vẹn), không phải <em>authentication</em> (xác thực danh tính).</li><li><strong>(c) Sai:</strong> Ngược lại — xác nhận danh tính lẫn nhau là <em>endpoint authentication</em>, không phải <em>message integrity</em> (hai khái niệm bị hoán đổi giữa b và c).</li><li><strong>(d) Đúng:</strong> <em>Access and availability</em> đảm bảo dịch vụ luôn sẵn sàng cho người dùng hợp lệ và bị đe dọa bởi DoS/DDoS.</li><li><strong>(e) Sai:</strong> Mã hóa (<em>encryption</em>) đơn thuần chỉ đảm bảo tính bí mật, <strong>không</strong> tự động bảo đảm tính toàn vẹn hay xác thực (cần thêm MAC, chữ ký số, nonce...).</li></ul>Có <strong>2</strong> phát biểu đúng (a, d) → chọn <strong>B</strong>."
  },
  {
    "id": "intro-31",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 31,
    "semester": "HK251",
    "stemHtml": "Alice sends a secret message to Bob using symmetric-key encryption. Consider the following statements:",
    "statements": [
      "Alice and Bob share a single key $K$; Alice encrypts using $K_A(m)$, and Bob decrypts using the same key $K$ to recover $m$.",
      "The core issue of symmetric encryption is that both parties must agree on the key over a secure channel before exchanging data.",
      "DES and AES are examples of symmetric-key encryption; AES uses a 128-bit block size with 128/192/256-bit keys.",
      "In symmetric-key encryption, the encryption key is public while the decryption key is kept secret.",
      "Symmetric-key encryption is generally much faster than public-key encryption, so in practice public-key encryption is typically used to exchange a session key, and symmetric-key encryption is then used for the data."
    ],
    "postStemHtml": "The number of true statements is:",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5"
    },
    "answer": "C",
    "explanation": "Xét từng phát biểu về mã hóa đối xứng (<em>symmetric-key encryption</em>):<br><ul><li><strong>(a) Đúng</strong> (theo ý định đề gốc, lưu ý ký hiệu): Alice và Bob dùng chung một khóa $K$ để mã hóa và giải mã.</li><li><strong>(b) Đúng:</strong> Vấn đề cốt lõi của mã hóa đối xứng là hai bên phải thỏa thuận trước khóa bí mật qua một kênh an toàn (<em>key distribution problem</em>).</li><li><strong>(c) Đúng:</strong> DES và AES là các thuật toán mã hóa đối xứng tiêu biểu; AES dùng kích thước khối 128 bit với khóa 128/192/256 bit.</li><li><strong>(d) Sai:</strong> Công khai khóa mã hóa và giữ bí mật khóa giải mã là đặc điểm của mã hóa <em>khóa công khai</em> (bất đối xứng), không phải đối xứng.</li><li><strong>(e) Đúng:</strong> Mã hóa đối xứng nhanh hơn nhiều so với khóa công khai, nên thực tế (ví dụ TLS) dùng khóa công khai để trao đổi <em>session key</em> rồi dùng khóa đối xứng để mã hóa dữ liệu.</li></ul>Có <strong>4</strong> phát biểu đúng (a, b, c, e) → chọn <strong>C</strong>.",
    "sourceNoteVi": "Phát biểu (a) trong đề gốc viết <code>K_A(m)</code> thay vì ký hiệu khóa đối xứng dùng chung <code>K(m)</code> (hoặc <code>K_{A-B}(m)</code>). Đáp án gốc vẫn là <strong>C</strong> (4 phát biểu đúng: a, b, c, e)."
  },
  {
    "id": "intro-32",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 32,
    "semester": "HK251",
    "stemHtml": "Consider the following statements about public-key encryption:",
    "statements": [
      "Each party has a key pair: a public key $K^+$ distributed openly and a private key $K^-$ kept only by its owner.",
      "To send a secret message to Bob, Alice encrypts it with Bob's public key; only Bob can decrypt it using his private key: \\[ K_B^-(K_B^+(m)) = m. \\]",
      "Public-key cryptography completely eliminates the need for both parties to agree on a shared secret key in advance over a secure channel.",
      "In RSA, security relies on the computational difficulty of factoring a very large integer into its prime factors.",
      "To create a digital signature, Alice encrypts (the hash of) the message with her own public key; anyone with Alice's private key can verify it.",
      "Public-key encryption has a much higher computational cost than symmetric encryption, so it is typically used only to exchange session keys."
    ],
    "postStemHtml": "The number of true statements is:",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6"
    },
    "answer": "C",
    "explanation": "Xét từng phát biểu về mã hóa khóa công khai (<em>public-key encryption</em>):<br><ul><li><strong>(a) Đúng:</strong> Mỗi bên sở hữu một cặp khóa: khóa công khai $K^+$ phổ biến rộng rãi và khóa riêng $K^-$ giữ bí mật.</li><li><strong>(b) Đúng:</strong> Để gửi bí mật cho Bob, Alice mã hóa bằng $K_B^+$ và chỉ Bob giải mã được bằng $K_B^-$: $K_B^-(K_B^+(m)) = m$.</li><li><strong>(c) Đúng:</strong> Mật mã khóa công khai giải quyết vấn đề phải chia sẻ trước khóa bí mật chung qua kênh an toàn.</li><li><strong>(d) Đúng:</strong> Độ an toàn của RSA dựa trên tính khó tính toán của việc phân tích số nguyên rất lớn ra thừa số nguyên tố.</li><li><strong>(e) Sai:</strong> Bị đảo ngược vai trò hai khóa! Để tạo chữ ký số, Alice phải ký (mã hóa giá trị băm) bằng <strong>khóa riêng</strong> $K_A^-$ của mình; bất kỳ ai cũng kiểm chứng được bằng <strong>khóa công khai</strong> $K_A^+$.</li><li><strong>(f) Đúng:</strong> Mã hóa khóa công khai có chi phí tính toán cao hơn rất nhiều so với đối xứng nên thường chỉ dùng để trao đổi <em>session key</em>.</li></ul>Có <strong>5</strong> phát biểu đúng (a, b, c, d, f) → chọn <strong>C</strong>."
  },
  {
    "id": "intro-33",
    "topic": "intro_security",
    "topicLabel": "Introduction & Security",
    "num": 33,
    "semester": "HK251",
    "stemHtml": "Consider the following statements about hash functions, MACs, digital signatures, and digital certificates:",
    "statements": [
      "Cryptographic hash functions (MD5, SHA-1) produce a fixed-length message digest from an arbitrary-length message, and it is computationally infeasible to find two different messages that yield the same digest.",
      "A MAC (Message Authentication Code) is created by hashing the message together with a shared secret key; this allows the receiver to verify message integrity and origin authentication.",
      "A digital signature is created by Alice encrypting the message digest with her private key rather than encrypting the entire message, primarily to reduce computational cost.",
      "Unlike a MAC that uses a shared secret key, a digital signature also provides non-repudiation.",
      "A nonce is a value used only once in a session; it prevents an attacker from recording and replaying an encrypted authentication message from a previous session.",
      "A certificate issued by a CA binds an entity's identity to its public key; the CA signs the certificate with the CA's private key, and the verifier checks it using the CA's public key.",
      "If only a plain (unkeyed) hash is attached to a message, an attacker in the middle can modify the message and recompute the corresponding digest without the receiver detecting it."
    ],
    "postStemHtml": "The number of true statements is:",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6"
    },
    "answer": "C",
    "explanation": "Xét cả 7 phát biểu theo chuẩn Kurose & Ross 9e:<br><ul><li><strong>(a) Đúng</strong> (theo định nghĩa sách giáo khoa Kurose & Ross 9e): Hàm băm mật mã tạo <em>message digest</em> độ dài cố định và về lý thuyết khó tìm hai thông điệp cho cùng giá trị băm. <em>(Lưu ý thực tế: cả MD5 và SHA-1 đều đã bị phá vỡ tính kháng va chạm trong mật mã học hiện đại.)</em></li><li><strong>(b) Đúng:</strong> <em>MAC</em> được tạo bằng cách băm thông điệp cùng khóa bí mật dùng chung, giúp xác minh tính toàn vẹn và nguồn gửi.</li><li><strong>(c) Đúng:</strong> Chữ ký số ký lên <em>message digest</em> bằng khóa riêng của Alice thay vì ký toàn bộ thông điệp nhằm giảm chi phí tính toán.</li><li><strong>(d) Đúng:</strong> Khác với MAC dùng khóa chia sẻ, chữ ký số chỉ tạo được từ khóa riêng của người gửi nên còn cung cấp tính chống chối bỏ (<em>non-repudiation</em>).</li><li><strong>(e) Đúng:</strong> <em>Nonce</em> (giá trị chỉ dùng một lần trong phiên) giúp chống tấn công phát lại (<em>replay attack</em>).</li><li><strong>(f) Đúng:</strong> Chứng chỉ số do CA cấp gắn danh tính thực thể với khóa công khai; CA ký bằng khóa riêng của CA và người kiểm tra dùng khóa công khai của CA để xác thực.</li><li><strong>(g) Đúng:</strong> Nếu chỉ đính kèm hàm băm thuần (không có khóa), kẻ tấn công trung gian có thể sửa thông điệp và tính lại giá trị băm tương ứng mà bên nhận không phát hiện được.</li></ul><strong>Kết luận học thuật:</strong> Theo định nghĩa chuẩn trong giáo trình Kurose & Ross 9e, cả <strong>7/7</strong> phát biểu (a)–(g) đều đúng (xem ghi chú nguồn về sai lệch với đáp án gốc <strong>C</strong>).",
    "sourceNoteVi": "Đáp án gốc ghi <strong>C</strong> (5 phát biểu đúng) và các lựa chọn chỉ từ 3 đến 6. Tuy nhiên, theo định nghĩa chuẩn Kurose & Ross 9e thì cả <strong>7 phát biểu (a)–(g) đều đúng</strong>; kể cả khi loại trừ (a) do MD5 và SHA-1 đã bị tìm thấy va chạm thực tế thì vẫn còn <strong>6 phát biểu đúng (b)–(g)</strong>, tương ứng phương án <strong>D</strong>."
  },
  {
    "id": "app-1",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 1,
    "semester": "HK252",
    "stemHtml": "With non-persistent HTTP, each downloaded object requires establishing a separate TCP connection. How many RTTs are required per object?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "B",
    "explanation": "Với <strong>non-persistent HTTP</strong> (HTTP không bền vững), mỗi đối tượng (<em>object</em>) phải mở một kết nối TCP riêng:<br><ul><li><strong>RTT thứ 1:</strong> thiết lập kết nối TCP (<em>three-way handshake</em> — gói ACK cuối có thể gửi kèm yêu cầu HTTP GET).</li><li><strong>RTT thứ 2:</strong> server nhận HTTP request và trả về HTTP response chứa đối tượng (cộng thời gian truyền file).</li></ul>Do đó mỗi đối tượng cần $2\\text{ RTT}$ (chưa kể thời gian truyền) → đáp án <strong>B</strong>."
  },
  {
    "id": "app-2",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 2,
    "semester": "HK252",
    "stemHtml": "Alice uses an email client running IMAP to retrieve messages from her mail server. Which protocol transferred the email from the sender's mail server to Alice's mail server?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "POP3",
      "B": "SMTP",
      "C": "IMAP",
      "D": "HTTP"
    },
    "answer": "B",
    "explanation": "Trong kiến trúc email (Kurose &amp; Ross 9e), <strong>SMTP</strong> là giao thức đẩy (<em>push protocol</em>) dùng để chuyển thư từ <em>sender's user agent</em> lên <em>sender's mail server</em> và từ <em>sender's mail server</em> sang <em>receiver's mail server</em>.<br><strong>IMAP</strong> (cùng POP3, HTTP) chỉ là giao thức truy cập thư (<em>mail access protocol</em>, dạng <em>pull</em>) để Alice lấy thư từ mail server của chính mình về client → đáp án <strong>B</strong>."
  },
  {
    "id": "app-3",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 3,
    "semester": "HK252",
    "stemHtml": "What is the purpose of introducing the server push mechanism in HTTP/2?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Compresses message headers to save bandwidth.",
      "B": "Allows the server to proactively send objects it knows the client will need, thereby eliminating the delay of waiting for explicit client requests.",
      "C": "Encrypts all content exchanged between the client and the server.",
      "D": "Helps the server store the client's session state."
    },
    "answer": "B",
    "explanation": "Cơ chế <strong>server push</strong> trong HTTP/2 cho phép server chủ động gửi trước các đối tượng (CSS, JS, ảnh...) mà nó biết client chắc chắn sẽ cần cho trang web hiện tại, nhờ đó loại bỏ độ trễ do phải chờ client gửi từng yêu cầu riêng lẻ.<br><em>Loại trừ:</em> A là <strong>HPACK</strong> (<em>header compression</em>); C là <strong>TLS/HTTPS</strong>; D là cơ chế <strong>cookies</strong> → đáp án <strong>B</strong>."
  },
  {
    "id": "app-4",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 4,
    "semester": "HK252",
    "stemHtml": "Which of the following applications distributes files using a peer-to-peer architecture, where each peer simultaneously downloads data chunks and uploads them to serve other peers?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "FTP",
      "B": "BitTorrent",
      "C": "SMTP",
      "D": "DNS"
    },
    "answer": "B",
    "explanation": "<strong>BitTorrent</strong> là ứng dụng phân phối tệp tiêu biểu theo kiến trúc <strong>peer-to-peer (P2P)</strong>: các nút ngang hàng (<em>peers</em>) vừa tải về các mảnh dữ liệu (<em>chunks</em>) vừa chia sẻ (tải lên) những mảnh đã có cho các <em>peer</em> khác.<br>FTP, SMTP và DNS không hoạt động theo mô hình P2P này → đáp án <strong>B</strong>."
  },
  {
    "id": "app-5",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 5,
    "semester": "HK252",
    "stemHtml": "Choose the <strong>correct</strong> statement when comparing persistent and non-persistent HTTP connections.",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "With non-persistent connections, multiple objects of the same Web page are transmitted over a single TCP connection.",
      "B": "Persistent connections must be closed immediately after the server finishes sending each object.",
      "C": "With a persistent connection between a browser and an origin server, a single TCP segment can carry two different HTTP request messages.",
      "D": "Non-persistent connections always yield shorter response times than persistent connections."
    },
    "answer": "C",
    "explanation": "<ul><li><strong>A sai:</strong> <em>non-persistent HTTP</em> chỉ truyền tối đa <strong>một đối tượng</strong> trên mỗi kết nối TCP.</li><li><strong>B sai:</strong> <em>persistent HTTP</em> giữ kết nối TCP mở sau khi gửi đối tượng để tái sử dụng cho các yêu cầu/đối tượng tiếp theo.</li><li><strong>C đúng:</strong> trên kết nối <strong>persistent HTTP</strong> (có <em>pipelining</em>), nhiều HTTP request liên tiếp đi chung một dòng byte TCP nên <strong>một TCP segment</strong> có thể chứa hai HTTP request khác nhau.</li><li><strong>D sai:</strong> <em>non-persistent</em> tốn nhiều RTT hơn ($2\\text{ RTT}$/đối tượng) nên thường chậm hơn <em>persistent</em>.</li></ul>→ đáp án <strong>C</strong>."
  },
  {
    "id": "app-6",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 6,
    "semester": "HK252",
    "stemHtml": "Which statement accurately describes the nature of the DNS system?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "DNS is a distributed database implemented in a hierarchy of name servers, together with an application-layer protocol that allows hosts to query it to resolve domain names.",
      "B": "DNS is a network-layer protocol used to select optimal packet routes between routers.",
      "C": "DNS is a service that dynamically assigns IP addresses to hosts when they boot up.",
      "D": "DNS is an application-layer protocol used to transfer files between two computers."
    },
    "answer": "A",
    "explanation": "Theo đúng định nghĩa trong Kurose &amp; Ross 9e, <strong>DNS (Domain Name System)</strong> vừa là một <strong>cơ sở dữ liệu phân tán</strong> (<em>distributed database</em>) được triển khai theo hệ thống phân cấp các máy chủ tên miền (<em>hierarchy of name servers</em>), vừa là một <strong>giao thức tầng ứng dụng</strong> (<em>application-layer protocol</em>) cho phép các host truy vấn để phân giải tên miền.<br><em>Loại trừ:</em> B là chức năng định tuyến (<em>network layer</em>); C là <strong>DHCP</strong>; D là <strong>FTP/HTTP</strong> → đáp án <strong>A</strong>."
  },
  {
    "id": "app-7",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 7,
    "semester": "HK252",
    "stemHtml": "A Web server does not retain any information about previous requests sent by a client; each request is processed completely independently. Therefore, HTTP is classified as what type of protocol?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Stateful",
      "B": "Connectionless",
      "C": "Stateless",
      "D": "Persistent"
    },
    "answer": "C",
    "explanation": "Vì Web server không lưu giữ thông tin về các yêu cầu trước đó của client và xử lý mỗi yêu cầu hoàn toàn độc lập, HTTP được phân loại là giao thức <strong>stateless</strong> (phi trạng thái).<br><em>Lưu ý:</em> muốn duy trì trạng thái phiên làm việc (như đăng nhập, giỏ hàng), ứng dụng Web dùng thêm <strong>cookies</strong>; còn HTTP vẫn chạy trên TCP nên không gọi là <em>connectionless</em> → đáp án <strong>C</strong>."
  },
  {
    "id": "app-8",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 8,
    "semester": "HK252",
    "stemHtml": "Every DNS resource record includes a parameter indicating how long the record may remain in cache before it must be refreshed or removed. What is this parameter called?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Type.",
      "B": "Class.",
      "C": "TTL.",
      "D": "Name."
    },
    "answer": "C",
    "explanation": "Mỗi bản ghi tài nguyên DNS (<em>DNS resource record — RR</em>) là một bộ 4 giá trị <code>(Name, Value, Type, TTL)</code>. Trong đó <strong>TTL (Time to Live)</strong> quy định thời gian bản ghi được phép lưu trong bộ nhớ đệm (<em>cache</em>) trước khi bị xóa hoặc cần làm mới → đáp án <strong>C</strong>."
  },
  {
    "id": "app-9",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 9,
    "semester": "HK252",
    "stemHtml": "The request line of an HTTP request message contains only a fixed set of fields. Which of the following is <strong>not</strong> part of the request line and is placed in the header section instead?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Method.",
      "B": "Host.",
      "C": "Request Target.",
      "D": "HTTP Version."
    },
    "answer": "B",
    "explanation": "Dòng yêu cầu (<em>request line</em>) của HTTP request có định dạng cố định gồm 3 trường: <code>Method SP Request-Target (URL) SP HTTP-Version CRLF</code> (ví dụ: <code>GET /index.html HTTP/1.1</code>).<br>Trường <strong><code>Host</code></strong> (<code>Host: www.example.com</code>) là một dòng tiêu đề (<em>header line</em>), không nằm trong <em>request line</em> → đáp án <strong>B</strong>."
  },
  {
    "id": "app-10",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 10,
    "semester": "HK252",
    "stemHtml": "An intermediary device located between a browser and a Web server that caches copies of previously fetched resources to quickly serve subsequent requests is called what?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Mail Server.",
      "B": "DHCP Server.",
      "C": "Proxy Server.",
      "D": "NAT Gateway."
    },
    "answer": "C",
    "explanation": "Thiết bị trung gian nằm giữa trình duyệt và máy chủ Web gốc (<em>origin server</em>), lưu bản sao (<em>cache</em>) các đối tượng đã tải để phản hồi nhanh cho các yêu cầu tiếp theo được gọi là <strong>Proxy Server</strong> (hay <em>Web cache</em>).<br><em>Loại trừ:</em> <em>Mail Server</em> xử lý email; <em>DHCP Server</em> cấp phát IP; <em>NAT Gateway</em> dịch địa chỉ IP → đáp án <strong>C</strong>."
  },
  {
    "id": "app-11",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 11,
    "semester": "HK252",
    "stemHtml": "Consider the following statements about default protocol ports:",
    "statements": [
      "HTTP: TCP 80; HTTPS: TCP 443.",
      "DNS: UDP/TCP 53; SMTP: TCP 25.",
      "IMAP: TCP 143; POP3: TCP 110.",
      "FTP: TCP 20, 21; SSH: TCP 22."
    ],
    "postStemHtml": "How many of the statements above are true?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "D",
    "explanation": "Đánh giá từng phát biểu về cổng mặc định (<em>well-known ports</em>):<ul><li><strong>(a) Đúng:</strong> HTTP dùng <code>TCP 80</code>; HTTPS (HTTP over TLS) dùng <code>TCP 443</code>.</li><li><strong>(b) Đúng:</strong> DNS mặc định dùng <code>UDP 53</code> và dùng thêm <code>TCP 53</code> (khi phản hồi lớn hoặc truyền vùng — <em>zone transfer</em>); SMTP dùng <code>TCP 25</code>.</li><li><strong>(c) Đúng:</strong> IMAP (không mã hóa) dùng <code>TCP 143</code>; POP3 (không mã hóa) dùng <code>TCP 110</code>.</li><li><strong>(d) Đúng:</strong> FTP dùng <code>TCP 21</code> (kết nối điều khiển — <em>control connection</em>) và <code>TCP 20</code> (kết nối dữ liệu — <em>data connection</em> ở chế độ <em>active</em>); SSH dùng <code>TCP 22</code>.</li></ul>Có <strong>4</strong> phát biểu đúng → đáp án <strong>D</strong>."
  },
  {
    "id": "app-12",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 12,
    "semester": "HK252",
    "stemHtml": "A host needs to resolve a domain name to open a Web page. To which type of DNS server is the host's initial query typically sent?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Root DNS Server.",
      "B": "Local DNS Server.",
      "C": "TLD DNS Server.",
      "D": "Authoritative DNS Server."
    },
    "answer": "B",
    "explanation": "Khi một host cần phân giải tên miền, truy vấn DNS ban đầu thường được gửi tới <strong>Local DNS Server</strong> (máy chủ DNS cục bộ, thường do ISP hoặc tổ chức vận hành). Nếu bản ghi chưa có trong <em>cache</em>, <em>Local DNS server</em> sẽ đóng vai trò trung gian truy vấn tiếp lên <em>Root</em> → <em>TLD</em> → <em>Authoritative DNS server</em> → đáp án <strong>B</strong>."
  },
  {
    "id": "app-13",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 13,
    "semester": "HK252",
    "stemHtml": "Humans remember hosts by domain names, while network devices require IP addresses to forward packets. Which protocol is responsible for translating between these two forms of identifiers?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "DNS.",
      "B": "ARP.",
      "C": "SMTP.",
      "D": "HTTP."
    },
    "answer": "A",
    "explanation": "<strong>DNS (Domain Name System)</strong> là giao thức/hệ thống chuyển đổi giữa tên miền dễ nhớ với con người (<em>hostname/domain name</em>) và địa chỉ IP dùng cho việc chuyển tiếp gói tin.<br><em>Loại trừ:</em> <strong>ARP</strong> ánh xạ IP → địa chỉ MAC (tầng liên kết); <strong>SMTP</strong> chuyển email; <strong>HTTP</strong> truyền tài nguyên Web → đáp án <strong>A</strong>."
  },
  {
    "id": "app-14",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 14,
    "semester": "HK252",
    "stemHtml": "Consider the following statements:",
    "statements": [
      "HTTP/1.1 supports persistent connections, yet still suffers from application-layer <strong>Head-of-Line (HOL) blocking</strong> when using pipelining (subsequent requests must wait for earlier responses in order).",
      "HTTP/2 uses <strong>multiplexing</strong> over a single TCP connection, allowing multiple requests/responses to proceed concurrently by splitting them into <strong>frames</strong>, while also supporting <strong>header compression (HPACK)</strong> and server push.",
      "HTTP/3 still runs over <strong>TCP</strong> like HTTP/1.1 and HTTP/2, differing only in how headers are compressed.",
      "HTTP/3 uses the <strong>QUIC</strong> protocol running over UDP, eliminating transport-layer HOL blocking and providing faster connection setup through integrated TLS."
    ],
    "postStemHtml": "How many of the statements above are true?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "C",
    "explanation": "Đánh giá từng phát biểu:<ul><li><strong>(a) Đúng:</strong> HTTP/1.1 hỗ trợ kết nối bền vững (<em>persistent connection</em>), nhưng với <em>pipelining</em> các phản hồi phải trả về đúng thứ tự yêu cầu nên vẫn gặp <strong>Head-of-Line (HOL) blocking</strong> ở tầng ứng dụng.</li><li><strong>(b) Đúng:</strong> HTTP/2 thực hiện <strong>multiplexing</strong> trên một kết nối TCP duy nhất bằng cách chia thông điệp thành các <strong>frames</strong> đan xen, đồng thời hỗ trợ nén tiêu đề <strong>HPACK</strong> và <em>server push</em>.</li><li><strong>(c) Sai:</strong> HTTP/3 không chạy trên TCP mà chạy trên giao thức <strong>QUIC</strong> (nền UDP), chứ không chỉ khác mỗi cách nén header (ngoài ra HTTP/3 dùng <strong>QPACK</strong>).</li><li><strong>(d) Đúng:</strong> HTTP/3 dùng <strong>QUIC</strong> trên nền UDP, tách các luồng độc lập để loại bỏ <em>transport-layer HOL blocking</em> và tích hợp sẵn TLS giúp thiết lập kết nối nhanh hơn.</li></ul>Có <strong>3</strong> phát biểu đúng: (a), (b), (d) → đáp án <strong>C</strong>."
  },
  {
    "id": "app-15",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 15,
    "semester": "HK251",
    "stemHtml": "In a client–server file-sharing application, the distribution time grows linearly with the number of downloading peers, whereas in a peer-to-peer architecture it does not. What is the fundamental reason for this difference?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Because peers are always physically close together, so propagation delay is smaller.",
      "B": "Because each newly joining peer not only adds download demand but also contributes upload bandwidth to the system.",
      "C": "Because P2P protocols use UDP and thus avoid the overhead of TCP's three-way handshake.",
      "D": "Because data in a P2P network is compressed before transmission, reducing the total number of bytes to send."
    },
    "answer": "B",
    "explanation": "Trong phân phối tệp <em>client–server</em> (Kurose &amp; Ross 9e), $D_{cs} \\ge \\max\\left\\{\\frac{NF}{u_s}, \\frac{F}{d_{\\min}}\\right\\}$ nên thời gian phân phối tăng tuyến tính theo số lượng peer $N$.<br>Trong kiến trúc <strong>P2P</strong>, $D_{P2P} \\ge \\max\\left\\{\\frac{F}{u_s}, \\frac{F}{d_{\\min}}, \\frac{NF}{u_s + \\sum_{i=1}^N u_i}\\right\\}$: mỗi peer mới tham gia không chỉ tăng nhu cầu tải xuống ($F$) mà còn <strong>đóng góp thêm băng thông tải lên</strong> ($u_i$) cho toàn hệ thống (tính chất <em>self-scaling</em>) → đáp án <strong>B</strong>."
  },
  {
    "id": "app-16",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 16,
    "semester": "HK251",
    "stemHtml": "DNS uses UDP as its default transport protocol even though UDP does not guarantee reliable data delivery. What is the most reasonable justification for this choice?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Because UDP includes its own retransmission mechanism, providing the same reliability as TCP.",
      "B": "Because DNS messages typically fit in a single datagram; using UDP avoids connection setup and teardown overhead, while packet loss is simply handled by retrying the query at the application layer.",
      "C": "Because firewalls only allow UDP traffic through port 53.",
      "D": "Because DNS is required to broadcast to multiple servers simultaneously."
    },
    "answer": "B",
    "explanation": "Truy vấn và phản hồi DNS thường ngắn gọn, vừa đủ trong <strong>một UDP datagram</strong>. Dùng UDP giúp tránh độ trễ và chi phí thiết lập/đóng kết nối (<em>3-way handshake</em>) của TCP; nếu mất gói thì tầng ứng dụng chỉ cần hẹn giờ và gửi lại truy vấn.<br><em>Loại trừ:</em> A sai (UDP không có cơ chế truyền lại); C sai (DNS vẫn dùng TCP 53 khi cần); D sai (DNS không hoạt động theo kiểu <em>broadcast</em>) → đáp án <strong>B</strong>."
  },
  {
    "id": "app-17",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 17,
    "semester": "HK251",
    "stemHtml": "HTTP/2 splits messages into frames and interleaves them to mitigate Head-of-Line (HOL) blocking. Which statement is true regarding the limitation of this solution?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "This solution completely eliminates HOL blocking at all layers, making QUIC unnecessary.",
      "B": "Application-layer HOL blocking is resolved, but because all streams still share a single TCP connection, a lost packet causes data for all subsequent streams to wait.",
      "C": "This solution is only effective when the server and client are in the same local network.",
      "D": "Splitting messages into frames increases the number of parallel TCP connections, thereby consuming more server resources."
    },
    "answer": "B",
    "explanation": "HTTP/2 chia thông điệp thành các <em>frames</em> và đan xen nhiều luồng (<em>streams</em>) nên đã giải quyết được <strong>application-layer HOL blocking</strong>. Tuy nhiên, vì tất cả các luồng vẫn dùng chung <strong>một kết nối TCP duy nhất</strong>, khi một gói TCP bị mất, TCP phải dừng giao dữ liệu cho toàn bộ các luồng phía sau cho đến khi gói đó được truyền lại (<strong>transport-layer HOL blocking</strong>). Đây chính là lý do ra đời QUIC/HTTP/3 → đáp án <strong>B</strong>."
  },
  {
    "id": "app-18",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 18,
    "semester": "HK251",
    "stemHtml": "Consider the following statements:",
    "statements": [
      "HTTP remembers which clients have previously sent requests in order to handle them differently next time.",
      "For 10 objects, non-persistent HTTP (without pipelining) takes more RTTs than persistent HTTP.",
      "The request line contains Method + URL + HTTP version; the status line contains HTTP version + status code + status phrase.",
      "Cookies are typically sent along in the request header (the <code>Cookie:</code> line).",
      "A Web cache acts as a server to the client and as a client to the origin server, and can respond immediately if its cached copy is still valid.",
      "A proxy server acts as an intermediary between the client and destination server, and can perform caching, content filtering, and client IP hiding."
    ],
    "postStemHtml": "How many of the statements above are true?",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6"
    },
    "answer": "B",
    "explanation": "Đánh giá từng phát biểu (đối chiếu với ghi chú đáp án gốc bên dưới):<ul><li><strong>(a) Sai:</strong> HTTP là giao thức <strong>stateless</strong> — server không tự ghi nhớ các client đã từng gửi yêu cầu trước đó (cần dùng <em>cookies</em> để quản lý trạng thái).</li><li><strong>(b) Đúng:</strong> Với 10 đối tượng, <em>non-persistent HTTP</em> (không <em>pipelining</em>) cần $2\\text{ RTT}$ cho mỗi đối tượng (khoảng $20\\text{ RTT}$, hoặc $22\\text{ RTT}$ nếu tính cả tệp HTML gốc), nhiều hơn <em>persistent HTTP</em>.</li><li><strong>(c) Đúng*:</strong> Theo Kurose &amp; Ross 9e (Hình 2.8), <em>request line</em> gồm <code>Method + URL + HTTP version</code> và <em>status line</em> gồm <code>HTTP version + status code + status phrase</code>. <em>(Có thể bị đáp án gốc coi là sai nếu xét khắt khe thuật ngữ <code>request-target</code> thay cho <code>URL</code>.)</em></li><li><strong>(d) Đúng:</strong> Trình duyệt thường gửi cookie kèm trong dòng tiêu đề <code>Cookie:</code> của HTTP request.</li><li><strong>(e) Đúng:</strong> <em>Web cache</em> đóng vai trò <em>server</em> với client và <em>client</em> với <em>origin server</em>, đồng thời có thể phản hồi ngay nếu bản sao còn hợp lệ.</li><li><strong>(f) Đúng:</strong> <em>Proxy server</em> nằm trung gian giữa client và server đích, có thể thực hiện <em>caching</em>, lọc nội dung (<em>content filtering</em>) và ẩn IP của client.</li></ul>Theo đáp án gốc của đề: <strong>4</strong> phát biểu đúng → đáp án <strong>B</strong>.",
    "sourceNoteVi": "Đáp án gốc (bản tiếng Việt) chọn <strong>B (4 phát biểu đúng)</strong>. Tuy nhiên theo Kurose &amp; Ross 9e, phát biểu <strong>(a)</strong> rõ ràng <strong>Sai</strong> (HTTP là <em>stateless</em>), còn cả 5 phát biểu <strong>(b)–(f)</strong> thường đều được xem là <strong>Đúng</strong> (tức <strong>5</strong> phát biểu đúng, phương án <strong>C</strong>), trừ khi câu <strong>(c)</strong> bị chấm sai vì dùng từ \"URL\" thay cho \"request-target/path\"."
  },
  {
    "id": "app-19",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 19,
    "semester": "HK251",
    "stemHtml": "Consider the following statements:",
    "statements": [
      "When two users share the same mail server (e.g., <code>A@abc.com</code> sending to <code>B@abc.com</code>), the mail server uses SMTP both to place the mail into a message queue and to push it directly into B's mailbox without going through another mail server.",
      "When sending mail between different servers (<code>A@abc.com</code> $\\rightarrow$ <code>B@xyz.com</code>), the <code>abc.com</code> mail server acts as an SMTP client, actively opening a TCP connection to the <code>xyz.com</code> mail server (acting as an SMTP server) to transfer the mail.",
      "Email header lines (<code>From</code>, <code>To</code>, <code>Subject</code>, <code>Date</code>, …) are SMTP commands (such as <code>HELO</code>, <code>MAIL FROM</code>, <code>RCPT TO</code>) used to control the mail transfer protocol.",
      "The mailbox stores outgoing mail waiting to be sent on the sender's server, while the message queue stores successfully received mail on the receiver's server.",
      "SMTP is a <strong>push</strong> protocol because the mail server actively pushes mail to the destination mail server, whereas IMAP/POP3 are <strong>pull</strong> protocols because the mail client actively retrieves mail from the mail server."
    ],
    "postStemHtml": "How many of the statements above are true?",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5"
    },
    "answer": "B",
    "explanation": "Đánh giá từng phát biểu (đối chiếu với ghi chú đáp án gốc bên dưới):<ul><li><strong>(a) Đúng* (theo đáp án gốc):</strong> Cùng một mail server vẫn tự nhận thư và đưa vào hộp thư của B mà không chuyển qua server khác. <em>(Lưu ý kỹ thuật Kurose &amp; Ross 9e: câu này diễn đạt chưa chặt vì thực tế server đưa thẳng thư vào mailbox người nhận chứ không cần xếp qua hàng đợi SMTP gửi đi.)</em></li><li><strong>(b) Đúng:</strong> Khi gửi giữa hai mail server khác nhau (<code>abc.com</code> → <code>xyz.com</code>), server gửi đóng vai trò <strong>SMTP client</strong> chủ động mở kết nối TCP đến server nhận (<strong>SMTP server</strong>).</li><li><strong>(c) Sai:</strong> Các dòng tiêu đề thư (<code>From</code>, <code>To</code>, <code>Subject</code>, <code>Date</code>…) thuộc định dạng nội dung email (<em>mail message headers</em>), khác với các <strong>lệnh SMTP</strong> (<code>HELO</code>, <code>MAIL FROM</code>, <code>RCPT TO</code>…) dùng để điều khiển giao thức truyền thư.</li><li><strong>(d) Sai:</strong> Bị đảo ngược hoàn toàn: <strong>message queue</strong> nằm trên server gửi (chứa thư chờ gửi đi), còn <strong>mailbox</strong> nằm trên server nhận (chứa thư đến của người dùng).</li><li><strong>(e) Đúng:</strong> <strong>SMTP</strong> là giao thức đẩy (<em>push protocol</em>) vì server gửi chủ động đẩy thư sang server đích; <strong>IMAP/POP3</strong> là giao thức kéo (<em>pull protocol</em>) vì client chủ động lấy thư từ server về.</li></ul>Theo đáp án gốc: tính (a), (b), (e) là đúng → <strong>3</strong> phát biểu đúng → đáp án <strong>B</strong>.",
    "sourceNoteVi": "Đáp án gốc (bản tiếng Việt) chọn <strong>B (3 phát biểu đúng)</strong>, tính <strong>(a), (b), (e)</strong> là Đúng còn <strong>(c), (d)</strong> rõ ràng Sai. Xét kỹ theo Kurose &amp; Ross 9e, phát biểu <strong>(a)</strong> diễn đạt hơi thiếu chặt chẽ: khi người gửi và người nhận dùng chung một mail server, <em>user agent</em> nộp thư lên server và server đặt trực tiếp vào mailbox người nhận mà không cần đưa qua hàng đợi SMTP gửi đi (<em>outgoing SMTP message queue</em>)."
  },
  {
    "id": "app-20",
    "topic": "application",
    "topicLabel": "Application Layer",
    "num": 20,
    "semester": "HK251",
    "stemHtml": "Consider the following statements:",
    "statements": [
      "A DNS resource record is a 4-tuple (<code>Name</code>, <code>Value</code>, <code>Type</code>, <code>TTL</code>), where the meanings of <code>Name</code> and <code>Value</code> depend on the record's <code>Type</code>.",
      "Among the 4 common record types: <strong>A</strong> maps a hostname $\\rightarrow$ IP address, <strong>NS</strong> returns the hostname of the authoritative DNS server for a domain, <strong>CNAME</strong> provides an alias for a canonical hostname, and <strong>MX</strong> returns the mail server name associated with a domain.",
      "<strong>Iterated query</strong>: the queried DNS server asks other servers on the client's behalf and returns the final result; <strong>Recursive query</strong>: the DNS server simply replies “I don't know, ask server X” so the client queries further itself.",
      "A <strong>Root DNS server</strong> knows the addresses of <strong>TLD servers</strong>; TLD servers (<code>.com</code>, <code>.org</code>, <code>.edu</code>, …) know the addresses of <strong>Authoritative servers</strong> for each domain; Authoritative servers store the official resource records (<code>A</code>, <code>MX</code>, …) for that domain."
    ],
    "postStemHtml": "How many of the statements above are true?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "C",
    "explanation": "Đánh giá từng phát biểu về DNS:<ul><li><strong>(a) Đúng:</strong> Mỗi bản ghi tài nguyên DNS (<em>resource record</em>) là bộ 4 <code>(Name, Value, Type, TTL)</code>, trong đó ý nghĩa của <code>Name</code> và <code>Value</code> phụ thuộc vào <code>Type</code>.</li><li><strong>(b) Đúng:</strong> <strong>A</strong> ánh xạ hostname → IP; <strong>NS</strong> trả về tên <em>authoritative DNS server</em> của miền; <strong>CNAME</strong> trả về tên chính thức (<em>canonical hostname</em>) từ bí danh; <strong>MX</strong> trả về tên mail server của miền.</li><li><strong>(c) Sai:</strong> Bị đảo ngược định nghĩa: trong <strong>recursive query</strong> (truy vấn đệ quy), DNS server tự truy vấn hộ các server khác rồi trả kết quả cuối cùng; trong <strong>iterated query</strong> (truy vấn lặp), server trả về địa chỉ server tiếp theo để bên hỏi tự truy vấn tiếp.</li><li><strong>(d) Đúng:</strong> Phân cấp DNS chuẩn: <strong>Root DNS server</strong> biết địa chỉ <strong>TLD server</strong> (<code>.com</code>, <code>.org</code>, <code>.edu</code>…); TLD server biết <strong>Authoritative server</strong> của từng miền; Authoritative server giữ các bản ghi chính thức (<code>A</code>, <code>MX</code>…).</li></ul>Có <strong>3</strong> phát biểu đúng: (a), (b), (d) → đáp án <strong>C</strong>."
  },
  {
    "id": "trans-1",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 1,
    "semester": "HK252",
    "stemHtml": "TCP must ensure that the sender does not push data faster than the receiver can accept and process it. Which mechanism handles this?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Congestion control based on the number of duplicate ACKs received.",
      "B": "Flow control: the receiver advertises its receive window (<code>rwnd</code>) in ACK segments sent back to the sender.",
      "C": "The Slow Start mechanism, which gradually increases the congestion window each RTT.",
      "D": "The checksum mechanism, which detects corrupted bytes in transit."
    },
    "answer": "B",
    "explanation": "<strong>Đáp án B.</strong> <strong>Điều khiển luồng</strong> (<em>Flow Control</em>) đảm bảo bên gửi không đẩy dữ liệu nhanh hơn khả năng nhận và xử lý của bên nhận (tránh tràn bộ đệm nhận — <em>receiver buffer overflow</em>). Bên nhận thực hiện bằng cách quảng bá kích thước không gian trống còn lại qua trường <code>rwnd</code> (<em>receive window</em>) trong header của các TCP segment gửi về bên gửi.<br><ul><li><strong>A sai:</strong> Điều khiển tắc nghẽn (<em>Congestion Control</em>) dựa vào duplicate ACK để tránh quá tải mạng, không phải bộ đệm bên nhận.</li><li><strong>C sai:</strong> Slow Start là một pha của Congestion Control nhằm thăm dò băng thông khả dụng của mạng.</li><li><strong>D sai:</strong> Checksum chỉ phát hiện lỗi bit trên đường truyền.</li></ul>"
  },
  {
    "id": "trans-2",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 2,
    "semester": "HK252",
    "stemHtml": "Which event causes a TCP sender to trigger fast retransmit without waiting for the timeout interval to expire?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Receiving an ACK with a value larger than expected.",
      "B": "The retransmission timer has just been restarted.",
      "C": "Receiving three duplicate ACKs for the same sequence number.",
      "D": "The advertised receive window <code>rwnd</code> equals 0."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án C.</strong> Trong TCP, khi bên nhận nhận được các segment đến sai thứ tự (do nghi mất gói phía trước), nó gửi lại ACK của byte cuối cùng nhận đúng liên tiếp. Việc bên gửi nhận được <strong>3 ACK trùng lặp</strong> (<em>3 duplicate ACKs</em> — tổng cộng 4 ACK giống nhau) là dấu hiệu mạnh cho thấy segment tương ứng đã bị mất, kích hoạt cơ chế <strong>Truyền lại nhanh</strong> (<em>Fast Retransmit</em>) ngay lập tức mà không cần chờ hết hạn timer (<em>timeout</em>).<br><ul><li><strong>A, B sai:</strong> Không phải điều kiện kích hoạt Fast Retransmit.</li><li><strong>D sai:</strong> <code>rwnd = 0</code> là báo bộ đệm bên nhận đang đầy (bên gửi tạm dừng và thỉnh thoảng gửi segment thăm dò 1 byte).</li></ul>"
  },
  {
    "id": "trans-3",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 3,
    "semester": "HK252",
    "stemHtml": "How many segment-exchange steps complete the TCP connection establishment procedure between a client and a server?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "1 step",
      "B": "2 steps",
      "C": "3 steps",
      "D": "4 steps"
    },
    "answer": "C",
    "explanation": "<strong>Đáp án C.</strong> TCP thiết lập kết nối theo quy trình <strong>bắt tay 3 bước</strong> (<em>Three-Way Handshake</em>) gồm 3 segment:<br><ul><li>Bước 1: Client → Server: <code>SYN</code> (<code>SYN=1</code>, gửi <code>client_isn</code>).</li><li>Bước 2: Server → Client: <code>SYNACK</code> (<code>SYN=1</code>, <code>ACK=client_isn+1</code>, gửi <code>server_isn</code>).</li><li>Bước 3: Client → Server: <code>ACK</code> (<code>SYN=0</code>, <code>ACK=server_isn+1</code>, có thể kèm dữ liệu ứng dụng).</li></ul>(Lưu ý: 4 bước thường gặp khi đóng kết nối hoàn toàn hai chiều với hai cặp <code>FIN</code>/<code>ACK</code> riêng biệt.)"
  },
  {
    "id": "trans-4",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 4,
    "semester": "HK252",
    "stemHtml": "Multiple processes on the same host can exchange data over the network simultaneously. Which identifier does the Transport layer use to distinguish among these processes?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "MAC address",
      "B": "IP address",
      "C": "Process name assigned by the OS",
      "D": "Port number"
    },
    "answer": "D",
    "explanation": "<strong>Đáp án D.</strong> Tầng Giao vận (<em>Transport Layer</em>) sử dụng <strong>số hiệu cổng</strong> (<em>port number</em>, 16-bit) để phân biệt nhiều tiến trình/socket đang chạy đồng thời trên cùng một máy trạm (phục vụ <em>multiplexing</em> và <em>demultiplexing</em>).<br><ul><li><strong>A sai:</strong> Địa chỉ MAC dùng ở tầng Liên kết dữ liệu (<em>Link Layer</em>) để định danh giao tiếp trong cùng LAN.</li><li><strong>B sai:</strong> Địa chỉ IP dùng ở tầng Mạng (<em>Network Layer</em>) để định danh host (giao tiếp host-to-host).</li><li><strong>C sai:</strong> Tên tiến trình là thông tin nội bộ của hệ điều hành, không xuất hiện trong header gói tin.</li></ul>"
  },
  {
    "id": "trans-5",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 5,
    "semester": "HK252",
    "stemHtml": "UDP does not implement any congestion control mechanism. What is a potential consequence of this characteristic for the network?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "UDP flows can consume link bandwidth and force TCP connections to continuously throttle back, worsening congestion.",
      "B": "The Network layer automatically activates flow control on behalf of UDP.",
      "C": "Routers are forced to convert all UDP traffic into TCP before forwarding.",
      "D": "TCP automatically increases its congestion window to compensate for bandwidth taken by UDP."
    },
    "answer": "A",
    "explanation": "<strong>Đáp án A.</strong> UDP không có cơ chế <strong>điều khiển tắc nghẽn</strong> (<em>Congestion Control</em>), nên khi mạng quá tải, luồng UDP vẫn tiếp tục gửi ở tốc độ cố định (do ứng dụng quyết định). Ngược lại, các kết nối TCP sẽ liên tục giảm <code>cwnd</code> để nhường đường, dẫn đến việc UDP chiếm dụng băng thông liên kết và có thể làm tắc nghẽn nghiêm trọng hơn.<br><ul><li><strong>B, C, D sai:</strong> Tầng Mạng không tự bật flow control cho UDP; router không chuyển đổi UDP sang TCP; TCP giảm chứ không tăng <code>cwnd</code> khi xảy ra mất gói do tắc nghẽn.</li></ul>"
  },
  {
    "id": "trans-6",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 6,
    "semester": "HK252",
    "stemHtml": "A developer is building a UDP-based server application and needs the client's IP address and port number to send a reply. How is this information obtained?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "The server must first establish a connection with <code>connect()</code> before reading the source address.",
      "B": "The <code>recvfrom()</code> function returns the source address together with the data of each datagram.",
      "C": "The Application layer must embed the source address inside the payload; UDP does not provide it.",
      "D": "The server looks up the source address using a reverse DNS query."
    },
    "answer": "B",
    "explanation": "<strong>Đáp án B.</strong> Do UDP không hướng kết nối (<em>connectionless</em>), socket server nhận datagram từ nhiều client khác nhau trên cùng một port. Lời gọi hàm <code>recvfrom()</code> trả về cả nội dung dữ liệu (<em>payload</em>) lẫn <strong>địa chỉ nguồn</strong> (gồm IP nguồn và port nguồn) của từng datagram vừa đến, giúp server biết nơi gửi phản hồi.<br><ul><li><strong>A sai:</strong> Server UDP không thiết lập kết nối bằng <code>connect()</code> trước khi nhận dữ liệu từ client bất kỳ.</li><li><strong>C, D sai:</strong> Header UDP đã mang sẵn source port và header IP mang sẵn source IP nên không cần nhúng vào payload hay tra cứu DNS ngược.</li></ul>"
  },
  {
    "id": "trans-7",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 7,
    "semester": "HK252",
    "stemHtml": "TCP uses a single retransmission timer and doubles the timeout interval after each timer expiration. What is the main purpose of this exponential backoff mechanism?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "To accurately measure the propagation delay of the link.",
      "B": "To guarantee that every segment is retransmitted exactly once.",
      "C": "To gradually slow the retransmission rate when congestion is suspected, avoiding making congestion worse.",
      "D": "To synchronize the timers between the sender and the receiver."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án C.</strong> Khi xảy ra timeout, TCP giả định mạng đang bị tắc nghẽn. Việc nhân đôi khoảng thời gian chờ sau mỗi lần timeout liên tiếp — cơ chế <strong>lùi theo hàm mũ</strong> (<em>exponential backoff</em>, ví dụ $T \\to 2T \\to 4T \\dots$) — giúp làm chậm dần tốc độ truyền lại, tránh đổ thêm lưu lượng vào mạng đang quá tải.<br><ul><li><strong>A sai:</strong> Độ trễ được ước lượng từ <code>SampleRTT</code> và công thức EWMA, không lấy từ timeout bị nhân đôi (theo thuật toán Karn, không lấy mẫu RTT từ segment truyền lại).</li><li><strong>B, D sai:</strong> Không phải để giới hạn truyền lại đúng 1 lần hay đồng bộ đồng hồ hai đầu.</li></ul>"
  },
  {
    "id": "trans-8",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 8,
    "semester": "HK252",
    "stemHtml": "When writing a network application, which Transport-layer parameter does a developer typically have control over?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Choosing the Transport-layer protocol (TCP or UDP) and a few parameters such as buffer sizes.",
      "B": "The value of the congestion window <code>cwnd</code> for each RTT.",
      "C": "The expiration time of TCP's retransmission timer.",
      "D": "The path along which segments are forwarded through the network."
    },
    "answer": "A",
    "explanation": "<strong>Đáp án A.</strong> Trong mô hình lập trình socket, lập trình viên tầng Ứng dụng chỉ kiểm soát được việc <strong>chọn giao thức tầng Giao vận</strong> (TCP hay UDP) và một số tham số socket cơ bản như kích thước bộ đệm gửi/nhận (<em>buffer size</em>).<br><ul><li><strong>B, C sai:</strong> <code>cwnd</code> và bộ định thời truyền lại (<em>retransmission timer</em>) do ngăn xếp TCP trong hệ điều hành tự quản lý.</li><li><strong>D sai:</strong> Đường đi của gói tin (định tuyến/chuyển tiếp) do tầng Mạng quyết định.</li></ul>"
  },
  {
    "id": "trans-9",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 9,
    "semester": "HK252",
    "stemHtml": "TCP views application data as a continuous stream of bytes. In this context, what does a segment's Sequence Number represent?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "The number of segments previously transmitted.",
      "B": "The total number of bytes the receiver can still accept.",
      "C": "The number of data bytes contained in that segment.",
      "D": "The position of the segment's first data byte in the byte stream."
    },
    "answer": "D",
    "explanation": "<strong>Đáp án D.</strong> TCP xem dữ liệu là một <strong>dòng byte liên tục</strong> (<em>byte stream</em>) có đánh số thứ tự. Trường <strong>Số thứ tự</strong> (<em>Sequence Number</em>) trong header của một segment là chỉ số của <strong>byte dữ liệu đầu tiên</strong> nằm trong segment đó (tính từ ISN). Ví dụ: segment có <code>Seq = 100</code> mang 50 byte thì chứa các byte từ <code>100</code> đến <code>149</code>.<br><ul><li><strong>A, C sai:</strong> TCP đánh số theo byte, không phải theo số thứ tự segment hay độ dài dữ liệu segment.</li><li><strong>B sai:</strong> Số byte bên nhận còn nhận được là trường <code>rwnd</code> (Receive Window).</li></ul>"
  },
  {
    "id": "trans-10",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 10,
    "semester": "HK252",
    "stemHtml": "What is the collective name for the mechanisms that allow TCP to regulate its sending rate when the network shows signs of overload?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Flow control",
      "B": "Congestion control",
      "C": "Error correction",
      "D": "Demultiplexing"
    },
    "answer": "B",
    "explanation": "<strong>Đáp án B.</strong> <strong>Điều khiển tắc nghẽn</strong> (<em>Congestion Control</em>) là tập hợp các cơ chế (Slow Start, Congestion Avoidance, Fast Retransmit, Fast Recovery) giúp TCP tự điều chỉnh tốc độ gửi khi phát hiện mạng có dấu hiệu quá tải (thông qua timeout hoặc 3 duplicate ACKs).<br><ul><li><strong>A sai:</strong> Điều khiển luồng (<em>Flow Control</em>) tránh làm tràn bộ đệm của bên nhận.</li><li><strong>C, D sai:</strong> Error correction là sửa lỗi; Demultiplexing là phân kênh dữ liệu lên đúng socket.</li></ul>"
  },
  {
    "id": "trans-11",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 11,
    "semester": "HK252",
    "stemHtml": "After a segment arrives at the destination host, which field does the Transport layer examine to deliver the data to the correct application process?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Sequence Number",
      "B": "Destination IP address in the IP datagram",
      "C": "Destination port number",
      "D": "Segment checksum"
    },
    "answer": "C",
    "explanation": "<strong>Đáp án C.</strong> Khi datagram đã tới đúng máy đích (nhờ địa chỉ IP đích ở tầng Mạng), tầng Giao vận đọc <strong>số hiệu cổng đích</strong> (<em>Destination Port Number</em>) — cùng các trường liên quan nếu là TCP (bộ 4) hoặc UDP (bộ 2 kèm IP đích) — để chuyển giao dữ liệu lên đúng socket của tiến trình ứng dụng.<br><ul><li><strong>A, D sai:</strong> Sequence Number phục vụ truyền tin cậy/đúng thứ tự; Checksum kiểm tra lỗi bit.</li><li><strong>B sai:</strong> Địa chỉ IP đích được tầng Mạng dùng để chuyển gói đến đúng host (dù tầng Giao vận có kết hợp nó trong bộ định danh socket).</li></ul>"
  },
  {
    "id": "trans-12",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 12,
    "semester": "HK252",
    "stemHtml": "Besides multiplexing and demultiplexing, what additional service does UDP provide to the Application layer?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Guaranteeing that datagrams arrive at the destination in the order sent.",
      "B": "Error checking across the datagram using the checksum field.",
      "C": "Retransmitting datagrams lost in transit.",
      "D": "Regulating the sending rate according to the receiver's capacity."
    },
    "answer": "B",
    "explanation": "<strong>Đáp án B.</strong> Theo Kurose &amp; Ross, ngoài ghép/phân kênh (<em>multiplexing/demultiplexing</em>), dịch vụ bổ sung cơ bản của UDP là <strong>kiểm tra lỗi bit</strong> bằng trường <code>checksum</code> (lưu ý: phát hiện lỗi chứ không tự khôi phục hay truyền lại).<br><ul><li><strong>A, C, D sai:</strong> UDP không đảm bảo đúng thứ tự, không truyền lại gói mất và không có điều khiển luồng.</li></ul>"
  },
  {
    "id": "trans-13",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 13,
    "semester": "HK252",
    "stemHtml": "After TCP finishes the Slow Start phase and enters Congestion Avoidance, how does the congestion window (<code>cwnd</code>) grow from that point onward?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Continues to double after each RTT.",
      "B": "Increases by approximately 1 MSS per RTT.",
      "C": "Remains constant without increasing further.",
      "D": "Is reset to 1 MSS."
    },
    "answer": "B",
    "explanation": "<strong>Đáp án B.</strong> Sau khi <code>cwnd</code> đạt ngưỡng <code>ssthresh</code>, TCP kết thúc pha Slow Start (tăng hàm mũ) và chuyển sang pha <strong>Tránh tắc nghẽn</strong> (<em>Congestion Avoidance</em>). Trong pha này, TCP áp dụng tăng cộng tính (<em>Additive Increase</em>): <code>cwnd</code> tăng tuyến tính xấp xỉ <strong>1 MSS sau mỗi RTT</strong> (cụ thể, mỗi khi nhận 1 ACK mới, tăng thêm khoảng $\\text{MSS} \\times \\frac{\\text{MSS}}{\\text{cwnd}}$).<br><ul><li><strong>A sai:</strong> Nhân đôi mỗi RTT là hành vi của Slow Start.</li><li><strong>C, D sai:</strong> Không đứng yên; chỉ reset về 1 MSS khi xảy ra timeout.</li></ul>"
  },
  {
    "id": "trans-14",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 14,
    "semester": "HK252",
    "stemHtml": "A sender running TCP Reno receives three consecutive duplicate ACKs for the same byte. How is the congestion window updated?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Reset to 1 MSS.",
      "B": "Left unchanged.",
      "C": "Reduced to half of its current value.",
      "D": "Doubled."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án C.</strong> Trong <strong>TCP Reno</strong>, khi nhận <strong>3 ACK trùng lặp liên tiếp</strong> (<em>3 duplicate ACKs</em>), TCP xem đây là tắc nghẽn nhẹ nên áp dụng giảm nhân tính (<em>Multiplicative Decrease</em>): đặt <code>ssthresh = cwnd / 2</code> và <strong>giảm <code>cwnd</code> còn một nửa</strong> (sau pha Fast Recovery chuyển vào Congestion Avoidance, khác với TCP Tahoe vốn reset <code>cwnd = 1 MSS</code>).<br><ul><li><strong>A sai:</strong> Reset về 1 MSS xảy ra khi timeout (hoặc trong TCP Tahoe khi nhận 3 dup ACKs).</li><li><strong>B, D sai:</strong> Không giữ nguyên hay tăng gấp đôi khi đã phát hiện mất gói.</li></ul>"
  },
  {
    "id": "trans-15",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 15,
    "semester": "HK252",
    "stemHtml": "TCP numbers every byte in the data stream. What does the Sequence Number field in a segment header indicate?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "The byte number of the first data byte in that segment.",
      "B": "The total number of bytes sent since the connection started.",
      "C": "The segment's position in the sequence of transmitted segments.",
      "D": "The ACK number of the segment received immediately before."
    },
    "answer": "A",
    "explanation": "<strong>Đáp án A.</strong> TCP đánh số từng byte trong dòng dữ liệu; trường <strong>Sequence Number</strong> chỉ ra <strong>số thứ tự của byte dữ liệu đầu tiên</strong> trong segment hiện tại (cùng khái niệm với câu 9).<br><ul><li><strong>B sai:</strong> Không phải tổng số byte đã gửi từ đầu (dù nếu ISN = 0 và không có wrap-around/control byte thì có vẻ gần giống, nhưng bản chất luôn là chỉ số byte đầu tiên tính từ ISN).</li><li><strong>C sai:</strong> TCP đánh số theo byte, không theo thứ tự gói/segment.</li><li><strong>D sai:</strong> Số ACK mong đợi nằm ở trường Acknowledgement Number.</li></ul>"
  },
  {
    "id": "trans-16",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 16,
    "semester": "HK252",
    "stemHtml": "For real-time applications such as Internet telephony (VoIP), losing a small amount of data is acceptable, but delay must stay low. Which Transport-layer protocol is most suitable?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "TCP.",
      "B": "SCTP.",
      "C": "UDP.",
      "D": "SMTP."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án C.</strong> <strong>UDP</strong> là lựa chọn phù hợp nhất cho các ứng dụng thời gian thực như thoại Internet (VoIP) vì không mất thời gian bắt tay 3 bước, không có cơ chế truyền lại gói mất (tránh gây trễ đột ngột/jitter) và không bị congestion control làm giảm đột ngột tốc độ gửi.<br><ul><li><strong>A sai:</strong> TCP ưu tiên độ tin cậy hơn độ trễ.</li><li><strong>B sai:</strong> SCTP hướng kết nối/kiểm soát luồng và tắc nghẽn tương tự TCP, không phải giao thức tối giản ưu tiên cho VoIP cơ bản trong chương trình.</li><li><strong>D sai:</strong> SMTP là giao thức tầng Ứng dụng (dùng cho email, chạy trên TCP).</li></ul>"
  },
  {
    "id": "trans-17",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 17,
    "semester": "HK252",
    "stemHtml": "When signs of overload are detected along the path, TCP must lower its sending rate. What is the name of this mechanism?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Flow Control.",
      "B": "Congestion Control.",
      "C": "Error checking via Checksum.",
      "D": "Fragmentation."
    },
    "answer": "B",
    "explanation": "<strong>Đáp án B.</strong> Cơ chế giảm tốc độ gửi khi phát hiện dấu hiệu quá tải trên đường truyền (mạng) là <strong>Điều khiển tắc nghẽn</strong> (<em>Congestion Control</em>) — trùng nội dung với câu 10.<br><ul><li><strong>A sai:</strong> Flow Control là bảo vệ bộ đệm bên nhận (end-to-end).</li><li><strong>C, D sai:</strong> Checksum kiểm tra lỗi; Fragmentation là phân mảnh gói tin ở tầng Mạng (IP).</li></ul>"
  },
  {
    "id": "trans-18",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 18,
    "semester": "HK251",
    "stemHtml": "What is the main characteristic of the Go-Back-N (GBN) protocol?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "The receiver buffers and reorders all out-of-order packets.",
      "B": "When a packet is lost, the sender retransmits all packets starting from the lost packet onward.",
      "C": "Only the lost packet is retransmitted.",
      "D": "No ACK mechanism is used."
    },
    "answer": "B",
    "explanation": "<strong>Đáp án B.</strong> Trong giao thức <strong>Go-Back-N (GBN)</strong>, bên nhận không lưu đệm gói đến sai thứ tự (chỉ chấp nhận đúng gói <code>expectedseqnum</code> và gửi ACK tích lũy — <em>cumulative ACK</em>). Khi một gói bị mất, timer của gói chưa ACK cũ nhất hết hạn buộc bên gửi phải <strong>truyền lại gói đó và tất cả các gói đã gửi sau nó</strong> trong cửa sổ.<br><ul><li><strong>A, C sai:</strong> Lưu đệm gói sai thứ tự và chỉ truyền lại đúng gói mất là đặc điểm của Selective Repeat (SR).</li><li><strong>D sai:</strong> GBN vẫn dùng cumulative ACK.</li></ul>"
  },
  {
    "id": "trans-19",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 19,
    "semester": "HK251",
    "stemHtml": "What is characteristic of TCP when using Selective Acknowledgment (SACK)?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "When a packet is lost, the sender retransmits all packets sent after it.",
      "B": "The receiver discards out-of-order packets.",
      "C": "Only the missing packets are retransmitted.",
      "D": "ACKs are not used to acknowledge data."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án C.</strong> Tùy chọn <strong>Selective Acknowledgment (SACK)</strong> cho phép bên nhận thông báo chính xác những khối dữ liệu đến sai thứ tự nhưng hợp lệ mà nó đã nhận được. Nhờ đó, bên gửi <strong>chỉ cần truyền lại đúng những segment thực sự bị thiếu/mất</strong> thay vì gửi lại toàn bộ phía sau như GBN.<br><ul><li><strong>A, B sai:</strong> Đó là đặc điểm của Go-Back-N / TCP không có SACK.</li><li><strong>D sai:</strong> TCP SACK vẫn dùng trường ACK tích lũy bình thường kết hợp thêm option SACK blocks.</li></ul>"
  },
  {
    "id": "trans-20",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 20,
    "semester": "HK251",
    "stemHtml": "Which information does TCP use to identify the destination socket when performing demultiplexing?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Source Port only.",
      "B": "Destination Port only.",
      "C": "Destination IP and Source IP only.",
      "D": "Source IP, Destination IP, Source Port, Destination Port."
    },
    "answer": "D",
    "explanation": "<strong>Đáp án D.</strong> Phân kênh TCP (<em>connection-oriented demultiplexing</em>) định danh một socket kết nối bằng <strong>bộ 4</strong> (<em>4-tuple</em>): <code>(Source IP, Source Port, Destination IP, Destination Port)</code>. Nhờ đó, các client khác nhau dù có cùng port nguồn ngẫu nhiên vẫn được tách thành các socket riêng trên server.<br><ul><li><strong>A, B, C sai:</strong> Chỉ dùng một phần thông tin sẽ không đủ để phân biệt chính xác từng kết nối TCP (lưu ý: UDP chỉ dùng bộ 2 gồm Destination IP và Destination Port).</li></ul>"
  },
  {
    "id": "trans-21",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 21,
    "semester": "HK251",
    "stemHtml": "TCP uses a 32-bit Sequence Number. What is the maximum amount of data corresponding to this sequence number space?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "$2^{16}$ bytes.",
      "B": "$2^{24}$ bytes.",
      "C": "$2^{32}$ bytes.",
      "D": "Unlimited."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án C.</strong> Trường Sequence Number của TCP dài <strong>32 bit</strong> và đánh số theo từng byte. Không gian số thứ tự có đúng $2^{32}$ giá trị phân biệt (từ $0$ đến $2^{32} - 1$), tương ứng tối đa $2^{32}$ bytes ($\\approx 4\\text{ GiB}$) dữ liệu trước khi số thứ tự quay vòng (<em>wrap-around</em>)."
  },
  {
    "id": "trans-22",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 22,
    "semester": "HK251",
    "stemHtml": "How many of the following statements are true?",
    "statements": [
      "Two different UDP sockets on the same server can share the same destination port number if incoming packets have different source IP addresses.",
      "If a TCP server simultaneously receives connections from different clients that happen to pick the same random source port, the server can still distinguish them by their different source IP addresses in the 4-tuple.",
      "When the application data size is evenly divisible by MSS, the total number of segments created can still exceed the quotient if control segments (SYN, FIN, or pure ACKs) are included.",
      "Because UDP does not manage connections by a 4-tuple, two different processes on the same host cannot simultaneously receive UDP data on the same destination port."
    ],
    "postStemHtml": "",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "B",
    "explanation": "<strong>Đáp án nguồn: B (2 mệnh đề đúng)</strong> — <em>xem lưu ý đối chiếu Kurose &amp; Ross bên dưới.</em><br><ul><li><strong>(a) Sai:</strong> Theo chuẩn Kurose &amp; Ross 9e, phân kênh UDP (<em>connectionless demultiplexing</em>) chỉ dùng bộ 2 <code>(Destination IP, Destination Port)</code>. Hai datagram có cùng IP đích và port đích nhưng khác IP nguồn vẫn đi vào <strong>cùng một socket UDP</strong>.</li><li><strong>(b) Đúng:</strong> Phân kênh TCP dùng bộ 4 <code>(Src IP, Src Port, Dst IP, Dst Port)</code>; hai client khác nhau trùng <code>Src Port</code> vẫn khác nhau về <code>Src IP</code> nên server phân biệt được.</li><li><strong>(c) Đúng:</strong> Nếu kích thước dữ liệu ứng dụng $L$ chia hết cho $\\text{MSS}$, số segment <em>chứa dữ liệu</em> đúng bằng $L / \\text{MSS}$. Tuy nhiên, nếu tính tổng số segment được tạo ra kể cả các segment điều khiển (<code>SYN</code>, <code>FIN</code>, pure <code>ACK</code>), tổng số sẽ lớn hơn thương $L / \\text{MSS}$.</li><li><strong>(d) Đúng</strong> (theo mô hình mặc định): Do UDP chỉ phân kênh bằng <code>(Dst IP, Dst Port)</code>, hai tiến trình/socket khác nhau trên cùng một host thông thường không thể đồng thời nhận dữ liệu UDP trên cùng một cặp IP đích và port đích (nếu không bật tùy chọn hệ điều hành đặc biệt như <code>SO_REUSEPORT</code>).</li></ul>→ Theo chuẩn Kurose &amp; Ross 9e có <strong>3 mệnh đề đúng (b, c, d) → đáp án C</strong>.",
    "sourceNoteVi": "Đáp án gốc ghi B (2). Theo chuẩn Kurose & Ross 9th Edition, phát biểu (a) sai (UDP demultiplexing chỉ dùng bộ 2 IP đích và port đích), còn (b), (c), (d) đều đúng — tức 3 phát biểu đúng (C). Đáp án gốc có khả năng xem (d) là sai (ví dụ giả định tùy chọn chia sẻ port như <code>SO_REUSEPORT</code>) hoặc bị đếm nhầm."
  },
  {
    "id": "trans-23",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 23,
    "semester": "HK251",
    "stemHtml": "How many of the following statements are true?",
    "statements": [
      "UDP has a fixed 8-byte header and uses the UDP checksum to detect errors during data transmission.",
      "UDP is faster than TCP mainly because it lacks a three-way handshake, ACKs, flow control, and congestion control, reducing processing delay; its speed does not come solely from having a smaller header than TCP.",
      "When UDP and TCP share a congested link, TCP reduces its sending rate due to congestion control, whereas UDP can keep sending at a constant rate, potentially starving TCP of bandwidth.",
      "UDP is preferred for multimedia streaming, DNS, and SNMP because these applications tolerate some packet loss but are delay-sensitive, whereas TCP retransmission provides reliability at the cost of extra delay."
    ],
    "postStemHtml": "",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "D",
    "explanation": "<strong>Đáp án D (cả 4 mệnh đề đều đúng).</strong><br><ul><li><strong>(a) Đúng:</strong> Header UDP cố định đúng <strong>8 bytes</strong> (Source Port, Dest Port, Length, Checksum — mỗi trường 2 bytes) và dùng UDP checksum để phát hiện lỗi trên đường truyền.</li><li><strong>(b) Đúng:</strong> UDP nhanh/độ trễ thấp hơn TCP chủ yếu vì không thiết lập kết nối (3-way handshake), không ACK/truyền lại, không flow control và không congestion control — không chỉ vì header nhỏ hơn (8B so với tối thiểu 20B của TCP).</li><li><strong>(c) Đúng:</strong> Trên liên kết bị tắc nghẽn, TCP phải giảm tốc độ gửi do congestion control, trong khi UDP không có congestion control nên có thể tiếp tục gửi ở tốc độ cố định và chèn ép băng thông của TCP (<em>starving TCP</em>).</li><li><strong>(d) Đúng:</strong> Streaming đa phương tiện, DNS, SNMP ưu tiên độ trễ thấp và chấp nhận mất mát nhỏ (hoặc tự xử lý truy vấn lại ở tầng ứng dụng với DNS/SNMP), trong khi cơ chế truyền lại của TCP làm tăng độ trễ.</li></ul>"
  },
  {
    "id": "trans-24",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 24,
    "semester": "HK251",
    "stemHtml": "Consider the following statements about the TCP protocol and reliable data transfer mechanisms (how many are true?):",
    "statements": [
      "If the first byte in a TCP segment has Sequence Number 1000 and the segment carries 500 bytes of data (bytes 1000–1499), the ACK number returned when received intact without loss is 1500, i.e., the sequence number of the next expected byte.",
      "In Go-Back-N, if a packet in the window is lost, the sender must retransmit all packets from the lost packet onward, including packets that were transmitted correctly and arrived later but were discarded by the receiver as out of order.",
      "TCP computes <code>EstimatedRTT</code> using an exponentially weighted moving average (EWMA): \\smallskip\\centerline{$\\text{EstimatedRTT} = (1 - \\alpha) \\times \\text{EstimatedRTT} + \\alpha \\times \\text{SampleRTT}$,}\\smallskip where the latest <code>SampleRTT</code> has weight $\\alpha$ (typically $\\alpha = 0.125$); the timeout interval is set above <code>EstimatedRTT</code> by adding $4 \\times \\text{DevRTT}$ to avoid premature timeouts caused by delay fluctuations.",
      "TCP Fast Retransmit is triggered when the sender receives 3 consecutive duplicate ACKs for the same sequence number, enabling immediate retransmission of the suspected lost segment without waiting for the timeout to expire, thereby improving data transfer performance.",
      "In the 3-way handshake, the client sends a SYN with its ISN; the server replies with a SYNACK both acknowledging via $\\text{ACK} = \\text{ISN}_{\\text{client}} + 1$ and sending its own ISN; finally, the client sends an ACK acknowledging the server's ISN, completing connection setup before application data is transferred."
    ],
    "postStemHtml": "",
    "options": {
      "A": "2",
      "B": "3",
      "C": "4",
      "D": "5"
    },
    "answer": "D",
    "explanation": "<strong>Đáp án D (cả 5 mệnh đề đều đúng).</strong><br><ul><li><strong>(a) Đúng:</strong> Segment bắt đầu ở byte 1000 và mang 500 bytes (chỉ số $1000 \\dots 1499$). Vì TCP dùng ACK tích lũy chỉ byte tiếp theo mong đợi, số ACK trả về là $\\text{ACK} = 1000 + 500 = 1500$.</li><li><strong>(b) Đúng:</strong> Trong Go-Back-N, bên nhận loại bỏ (<em>discard</em>) các gói đến sai thứ tự, nên khi mất 1 gói trong cửa sổ, bên gửi phải truyền lại từ gói bị mất trở đi (gồm cả các gói sau từng đến đích nguyên vẹn nhưng bị loại bỏ).</li><li><strong>(c) Đúng:</strong> Công thức EWMA của <code>EstimatedRTT</code> (thường $\\alpha = 0.125$): $\\text{EstimatedRTT} = (1 - \\alpha) \\cdot \\text{EstimatedRTT} + \\alpha \\cdot \\text{SampleRTT}$, và $\\text{TimeoutInterval} = \\text{EstimatedRTT} + 4 \\cdot \\text{DevRTT}$ nhằm tạo biên an toàn tránh timeout sớm do biến động trễ.</li><li><strong>(d) Đúng:</strong> TCP Fast Retransmit kích hoạt khi nhận 3 ACK trùng lặp liên tiếp cho cùng một số thứ tự, truyền lại ngay segment nghi mất mà không cần chờ timeout.</li><li><strong>(e) Đúng:</strong> Bắt tay 3 bước gồm: Client gửi <code>SYN</code> kèm $\\text{ISN}_{\\text{client}}$ → Server đáp <code>SYNACK</code> với $\\text{ACK} = \\text{ISN}_{\\text{client}} + 1$ và $\\text{ISN}_{\\text{server}}$ → Client gửi <code>ACK</code> xác nhận $\\text{ISN}_{\\text{server}} + 1$, hoàn tất thiết lập kết nối.</li></ul>",
    "sourceNoteVi": "Đề gốc tiếng Việt lược bỏ cụm câu hỏi \"có bao nhiêu phát biểu đúng?\" trước các lựa chọn 2, 3, 4, 5; bản tiếng Anh đã bổ sung trong ngoặc đơn để khớp định dạng với câu 22 và 23."
  },
  {
    "id": "trans-25",
    "topic": "transport",
    "topicLabel": "Transport Layer",
    "num": 25,
    "semester": "HK251",
    "stemHtml": "Consider the following statements about TCP Slow Start, Congestion Control, and Flow Control (how many are true?):",
    "statements": [
      "In TCP Slow Start, <code>cwnd</code> (congestion window) starts small (typically 1 MSS) and doubles every RTT in which full ACKs are received (exponential growth) until reaching the threshold <code>ssthresh</code>, at which point it transitions to Congestion Avoidance with linear growth.",
      "In TCP Reno, when packet loss is detected via 3 duplicate ACKs (Fast Retransmit), <code>ssthresh</code> is set to half of the current <code>cwnd</code> and <code>cwnd</code> drops to <code>ssthresh</code> (Fast Recovery) before continuing in Congestion Avoidance, unlike a timeout where <code>cwnd</code> resets to 1 MSS and re-enters Slow Start.",
      "TCP Flow Control uses the receiver-advertised Receive Window (<code>rwnd</code>) field to limit how much additional data the sender may transmit, preventing receiver buffer overflow. It is an end-to-end mechanism independent of network congestion.",
      "TCP's effective sending rate at any moment is limited by the smaller of <code>cwnd</code> (from congestion control) and <code>rwnd</code> (advertised by the receiver), i.e., $\\text{effective window} = \\min(\\text{cwnd}, \\text{rwnd})$, showing that flow control and congestion control operate in parallel for two distinct purposes."
    ],
    "postStemHtml": "",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "D",
    "explanation": "<strong>Đáp án D (cả 4 mệnh đề đều đúng).</strong><br><ul><li><strong>(a) Đúng:</strong> Trong Slow Start, <code>cwnd</code> bắt đầu nhỏ (thường 1 MSS) và tăng gấp đôi sau mỗi RTT nhận đủ ACK (tăng hàm mũ) cho đến khi đạt <code>ssthresh</code>, sau đó chuyển sang Congestion Avoidance (tăng tuyến tính khoảng 1 MSS/RTT).</li><li><strong>(b) Đúng</strong> (theo tóm tắt giáo trình): Trong TCP Reno, khi nhận 3 duplicate ACKs, đặt $\\text{ssthresh} = \\text{cwnd}/2$ và hạ <code>cwnd</code> về <code>ssthresh</code> rồi tiếp tục Congestion Avoidance (xem ghi chú kỹ thuật chi tiết về Fast Recovery bên dưới); trái lại khi timeout, <code>cwnd</code> reset về 1 MSS và vào lại Slow Start.</li><li><strong>(c) Đúng:</strong> Flow Control dùng trường <code>rwnd</code> (Receive Window) do bên nhận quảng bá để ngăn tràn bộ đệm bên nhận — đây là cơ chế <em>end-to-end</em>, độc lập với tình trạng tắc nghẽn mạng.</li><li><strong>(d) Đúng:</strong> Lượng dữ liệu đang bay (<em>unacknowledged</em>) tối đa luôn bị giới hạn bởi $\\text{effective window} = \\min(\\text{cwnd}, \\text{rwnd})$, thể hiện hai cơ chế chạy song song cho hai mục đích khác nhau.</li></ul>",
    "sourceNoteVi": "1) Đề gốc tiếng Việt lược bỏ cụm \"có bao nhiêu phát biểu đúng?\" trước các lựa chọn 1, 2, 3, 4; bản tiếng Anh đã bổ sung cho rõ nghĩa.<br>2) <strong>Lưu ý chính xác kỹ thuật cho ý (b):</strong> Trong TCP Reno Fast Recovery đầy đủ, ngay khi nhận 3 duplicate ACKs, <code>cwnd</code> thực tế được đặt bằng $\\text{ssthresh} + 3\\text{ MSS}$ và tăng thêm 1 MSS cho mỗi duplicate ACK bổ sung; chỉ khi nhận ACK mới để thoát Fast Recovery thì <code>cwnd</code> mới được hạ xuống đúng bằng <code>ssthresh</code> để vào Congestion Avoidance. Phát biểu dùng cách tóm tắt đơn giản hóa quen thuộc trong bài giảng."
  },
  {
    "id": "net-1",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 1,
    "semester": "HK252",
    "stemHtml": "In some forwarding architectures, a router does not rely solely on the destination address, but can simultaneously inspect multiple fields in the packet header to determine the action. What is this generalized forwarding model called?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Destination-based forwarding.",
      "B": "Class-based forwarding, in which the packet is matched on multiple header fields and the corresponding action is applied.",
      "C": "Longest prefix matching forwarding.",
      "D": "First-come, first-served forwarding in the output queue."
    },
    "answer": "B",
    "explanation": "<strong>Đáp án đúng: B.</strong> Mô hình chuyển tiếp tổng quát (<em>generalized forwarding</em> / <em>match-plus-action</em>) cho phép router/switch đồng thời kiểm tra nhiều trường tiêu đề (tầng 2, 3, 4) và áp dụng hành động tương ứng (chuyển tiếp, loại bỏ, sửa tiêu đề...).<br><ul><li><strong>A sai:</strong> <em>Destination-based forwarding</em> là mô hình truyền thống, chỉ dựa vào địa chỉ IP đích.</li><li><strong>C sai:</strong> <em>Longest prefix matching</em> chỉ là quy tắc tra cứu trong chuyển tiếp dựa trên địa chỉ đích.</li><li><strong>D sai:</strong> FCFS (<em>First-Come, First-Served</em>) là cơ chế lập lịch hàng đợi (<em>packet scheduling</em>), không phải mô hình chuyển tiếp.</li></ul>",
    "sourceNoteVi": "Đề gốc ghi phương án B là “class-based forwarding”. Theo giáo trình Kurose & Ross (9e), mô hình khớp nhiều trường tiêu đề (header fields) và thực thi hành động tương ứng được gọi chính xác là <em>generalized forwarding</em> (chuyển tiếp tổng quát theo cơ chế <em>match-plus-action</em>)."
  },
  {
    "id": "net-2",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 2,
    "semester": "HK252",
    "stemHtml": "When a host newly joins a network and does not yet have a valid IP address, it needs to send a DHCP Discover message to locate a DHCP Server. Which destination address is used to transmit this message to devices in the same network?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "<code>192.168.1.1</code>.",
      "B": "<code>127.0.0.1</code>.",
      "C": "<code>255.255.255.255</code>.",
      "D": "<code>224.0.0.1</code>."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C.</strong> Khi host mới gia nhập mạng và chưa có địa chỉ IP, nó gửi bản tin <strong>DHCP Discover</strong> với địa chỉ IP nguồn <code>0.0.0.0</code> và địa chỉ IP đích quảng bá giới hạn (<em>limited broadcast address</em>) là <code>255.255.255.255</code> (trên UDP, cổng nguồn <code>68</code> → cổng đích <code>67</code>) để tiếp cận DHCP server trong cùng subnet.<br><ul><li><strong>A sai:</strong> <code>192.168.1.1</code> là địa chỉ unicast; host chưa biết IP của DHCP server.</li><li><strong>B sai:</strong> <code>127.0.0.1</code> là địa chỉ loopback nội bộ trên chính host.</li><li><strong>D sai:</strong> <code>224.0.0.1</code> là địa chỉ multicast tới mọi host, không dùng cho DHCP Discover.</li></ul>"
  },
  {
    "id": "net-3",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 3,
    "semester": "HK252",
    "stemHtml": "The 32-bit IPv4 address space is gradually being exhausted due to the rapid growth in Internet-connected devices. What is the fundamental, long-term solution to this problem?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Increasing the TTL field value in the IP header.",
      "B": "Transitioning to IPv6 with a 128-bit address space.",
      "C": "Shortening the address lease time assigned by DHCP.",
      "D": "Increasing the MTU size on all links."
    },
    "answer": "B",
    "explanation": "<strong>Đáp án đúng: B.</strong> IPv4 chỉ có $2^{32} \\approx 4{,}3$ tỷ địa chỉ. Giải pháp căn bản và lâu dài nhất để giải quyết cạn kiệt địa chỉ là chuyển sang <strong>IPv6</strong> với không gian địa chỉ 128-bit ($2^{128} \\approx 3{,}4 \\times 10^{38}$ địa chỉ).<br><ul><li><strong>A sai:</strong> <code>TTL</code> (<em>Time-To-Live</em>) chỉ dùng để giới hạn số chặng, chống vòng lặp định tuyến.</li><li><strong>C sai:</strong> Giảm <em>lease time</em> của DHCP chỉ giúp thu hồi/tái sử dụng IP nhanh hơn trong một mạng nhỏ, không tăng tổng không gian địa chỉ toàn cầu.</li><li><strong>D sai:</strong> <code>MTU</code> (<em>Maximum Transmission Unit</em>) là kích thước tối đa của gói dữ liệu trên liên kết, không liên quan đến số lượng địa chỉ IP.</li></ul>"
  },
  {
    "id": "net-4",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 4,
    "semester": "HK252",
    "stemHtml": "When a packet arrives at a router, the router matches information in the packet header against the contents of a data structure to determine the outgoing port. What is that data structure?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Forwarding table",
      "B": "ARP table",
      "C": "TCP connection state table",
      "D": "Input port queue buffer"
    },
    "answer": "A",
    "explanation": "<strong>Đáp án đúng: A.</strong> Khi gói tin đến router, router đối chiếu thông tin tiêu đề (thường là địa chỉ IP đích) với <strong>bảng chuyển tiếp (<em>forwarding table</em>)</strong> để xác định cổng ra (<em>outgoing port/interface</em>) tương ứng.<br><ul><li><strong>B sai:</strong> <em>ARP table</em> ánh xạ địa chỉ IP sang địa chỉ MAC trong cùng mạng LAN.</li><li><strong>C sai:</strong> Bảng trạng thái kết nối TCP thuộc tầng giao vận (<em>transport layer</em>) ở thiết bị đầu cuối.</li><li><strong>D sai:</strong> <em>Input port queue buffer</em> chỉ là bộ đệm lưu tạm gói tin tại cổng vào trước khi qua <em>switching fabric</em>.</li></ul>"
  },
  {
    "id": "net-5",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 5,
    "semester": "HK252",
    "stemHtml": "The controller in the SDN architecture is described as “logically centralized.” Why does this model still achieve fault tolerance and high availability?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Because each router stores a complete copy of the controller inside its own hardware.",
      "B": "Because the controller is only logically centralized, while physically it is implemented by a distributed set of servers that replicate and synchronize state with each other.",
      "C": "Because all control functions are placed on a single server located in a data center with backup power.",
      "D": "Because the controller does not store any state, so a failure at any time has no effect."
    },
    "answer": "B",
    "explanation": "<strong>Đáp án đúng: B.</strong> Trong kiến trúc <strong>SDN</strong> (<em>Software-Defined Networking</em>), bộ điều khiển (<em>controller</em>) chỉ <strong>tập trung về mặt logic (<em>logically centralized</em>)</strong> để cung cấp góc nhìn thống nhất về toàn mạng cho các ứng dụng điều khiển; nhưng <strong>về mặt vật lý (<em>physically distributed</em>)</strong>, nó được triển khai trên cụm nhiều máy chủ phân tán, sao chép và đồng bộ trạng thái (<em>state replication &amp; synchronization</em>) với nhau nhằm đạt khả năng chịu lỗi (<em>fault tolerance</em>), tính sẵn sàng cao (<em>high availability</em>) và khả năng mở rộng (<em>scalability</em>)."
  },
  {
    "id": "net-6",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 6,
    "semester": "HK252",
    "stemHtml": "Besides changing the source IP address, which other field must a NAT device modify in a packet leaving for the Internet?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Destination IP address",
      "B": "Source port number",
      "C": "Protocol field",
      "D": "TTL field"
    },
    "answer": "B",
    "explanation": "<strong>Đáp án đúng: B.</strong> Thiết bị <strong>NAT</strong> (<em>Network Address Translation</em>) sử dụng bảng ánh xạ (<em>NAT translation table</em>) để thay đổi cặp <code>(source IP, source port)</code> khi gói tin từ mạng nội bộ đi ra Internet (thành địa chỉ IP WAN và một cổng mới do NAT cấp phát), và ánh xạ ngược lại cặp <code>(destination IP, destination port)</code> khi gói tin trả về. Việc đổi cả <strong>số cổng nguồn (<em>source port number</em>)</strong> giúp NAT phân biệt nhiều luồng kết nối từ nhiều host nội bộ khác nhau cùng chia sẻ một địa chỉ IP công cộng."
  },
  {
    "id": "net-7",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 7,
    "semester": "HK252",
    "stemHtml": "In terms of network resource consumption, what advantage does static routing have over dynamic routing?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "It does not generate periodic routing update traffic, while saving router CPU and memory.",
      "B": "It converges faster whenever a link in the network fails.",
      "C": "It automatically detects and eliminates routing loops.",
      "D": "It allows routers to learn routes automatically without administrator intervention."
    },
    "answer": "A",
    "explanation": "<strong>Đáp án đúng: A.</strong> <strong>Định tuyến tĩnh (<em>static routing</em>)</strong> được quản trị viên cấu hình cố định nên router không cần chạy giao thức trao đổi bản tin cập nhật định kỳ (<em>no routing update overhead</em>), giúp tiết kiệm băng thông mạng cũng như tài nguyên CPU và bộ nhớ của router.<br><ul><li><strong>B, C, D sai:</strong> Đây đều là đặc điểm của định tuyến động (<em>dynamic routing</em>); định tuyến tĩnh không tự hội tụ khi đứt liên kết, không tự phát hiện/loại bỏ vòng lặp và không tự học đường.</li></ul>"
  },
  {
    "id": "net-8",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 8,
    "semester": "HK252",
    "stemHtml": "Which layers of the protocol stack does a typical router fully implement?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Only the Physical and Data Link layers.",
      "B": "The Physical, Data Link, and Network layers.",
      "C": "All five layers: Physical, Data Link, Network, Transport, and Application.",
      "D": "Only the Network and Transport layers."
    },
    "answer": "B",
    "explanation": "<strong>Đáp án đúng: B.</strong> Một <strong>router</strong> thông thường triển khai đầy đủ 3 tầng dưới cùng của chồng giao thức Internet: <strong>Vật lý (<em>Physical</em>)</strong>, <strong>Liên kết dữ liệu (<em>Data Link</em>)</strong> và <strong>Mạng (<em>Network</em>)</strong>.<br><ul><li><strong>A sai:</strong> Chỉ triển khai Physical và Data Link là đặc trưng của <em>link-layer switch</em>.</li><li><strong>C sai:</strong> Triển khai đủ cả 5 tầng là vai trò của thiết bị đầu cuối (<em>end system/host</em>).</li></ul>"
  },
  {
    "id": "net-9",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 9,
    "semester": "HK252",
    "stemHtml": "On which underlying algorithm does each node in Distance Vector routing update its path costs?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Dijkstra",
      "B": "Prim",
      "C": "Bellman-Ford",
      "D": "Kruskal"
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C.</strong> Các thuật toán định tuyến <strong>Distance Vector (DV)</strong> cập nhật ước lượng chi phí đường đi dựa trên phương trình/thuật toán <strong>Bellman-Ford</strong>:<br>$D_x(y) = \\min_v \\{ c(x, v) + D_v(y) \\}$<br><ul><li><strong>A sai:</strong> <em>Dijkstra</em> là thuật toán dùng cho định tuyến trạng thái liên kết (<em>Link State</em>).</li><li><strong>B, D sai:</strong> <em>Prim</em> và <em>Kruskal</em> là các thuật toán tìm cây khung nhỏ nhất (<em>Minimum Spanning Tree</em>).</li></ul>"
  },
  {
    "id": "net-10",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 10,
    "semester": "HK252",
    "stemHtml": "Companies such as Google build their own private networks connecting their data centers and connect directly to access ISPs to deliver content to users. What is this component of the Internet structure called?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Tier-1 ISP",
      "B": "Internet Exchange Point (IXP)",
      "C": "Content provider network",
      "D": "Local access ISP"
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C.</strong> Các tập đoàn lớn như Google tự xây dựng mạng riêng kết nối các trung tâm dữ liệu (<em>data centers</em>) và kết nối trực tiếp (<em>peering</em>) với ISP truy cập/IXP để đưa nội dung đến gần người dùng nhất, giảm độ trễ và chi phí trung chuyển. Thành phần này trong cấu trúc Internet gọi là <strong>Content provider network</strong> (mạng nhà cung cấp nội dung)."
  },
  {
    "id": "net-11",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 11,
    "semester": "HK252",
    "stemHtml": "ICMP is often considered to lie just above IP. In practice, how are ICMP messages transported across the network?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Placed in the payload of an IP datagram before being transmitted.",
      "B": "Encapsulated in a TCP segment to guarantee reliable delivery.",
      "C": "Encapsulated in a UDP datagram and sent to port 7.",
      "D": "Transmitted directly in a Data Link layer frame without IP."
    },
    "answer": "A",
    "explanation": "<strong>Đáp án đúng: A.</strong> Dù về mặt kiến trúc <strong>ICMP</strong> (<em>Internet Control Message Protocol</em>) thường được xem nằm ngay trên IP, trong thực tế bản tin ICMP được đặt trực tiếp vào phần <strong>payload của một IP datagram</strong> (trường giao thức tầng trên trong IPv4 header có giá trị <code>1</code>, còn trong IPv6 <em>Next Header</em> là <code>58</code>), <strong>không</strong> đóng gói qua TCP hay UDP."
  },
  {
    "id": "net-12",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 12,
    "semester": "HK252",
    "stemHtml": "In the BGP route selection process, after comparing the <code>LOCAL-PREF</code> attribute, if multiple routes remain tied, which attribute does the router examine next?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "<code>NEXT-HOP</code>",
      "B": "<code>AS-PATH</code> length",
      "C": "Sender's Router-ID",
      "D": "BGP session port number"
    },
    "answer": "B",
    "explanation": "<strong>Đáp án đúng: B.</strong> Theo quy tắc chọn đường <strong>BGP</strong> (<em>BGP route selection process</em>, Kurose &amp; Ross 9e), thứ tự ưu tiên gồm:<ul><li>(1) Giá trị <code>LOCAL-PREF</code> cao nhất (<em>local preference</em>).</li><li>(2) Độ dài <strong><code>AS-PATH</code> ngắn nhất</strong> (ít AS trung gian nhất).</li><li>(3) <em>Hot-potato routing</em>: chọn router <code>NEXT-HOP</code> có chi phí nội AS (<em>intra-AS cost</em>) nhỏ nhất.</li><li>(4) Nếu vẫn hòa, xét tiếp định danh BGP (<em>BGP identifier</em> / Router-ID).</li></ul>Do đó, ngay sau khi so sánh <code>LOCAL-PREF</code> mà vẫn hòa, router xét đến độ dài <strong><code>AS-PATH</code></strong>."
  },
  {
    "id": "net-13",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 13,
    "semester": "HK252",
    "stemHtml": "Regional ISPs must purchase transit services from a group of providers at the top of the Internet hierarchy with global reach. What is this group called?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Tier-1 ISP",
      "B": "Internet Exchange Point (IXP)",
      "C": "Access network",
      "D": "Content provider network"
    },
    "answer": "A",
    "explanation": "<strong>Đáp án đúng: A.</strong> Nhóm nhà cung cấp dịch vụ ở đỉnh hệ thống phân cấp Internet, có tầm phủ toàn cầu và kết nối ngang hàng miễn phí (<em>peering</em>) với nhau để bán dịch vụ chuyển tiếp (<em>transit</em>) cho các ISP khu vực (<em>regional ISPs</em>), được gọi là <strong>Tier-1 ISP</strong>."
  },
  {
    "id": "net-14",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 14,
    "semester": "HK252",
    "stemHtml": "The rate at which packets are switched to an output port of a router exceeds the rate of the link attached to that port. What happens at the output buffer?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Packets are sent back to the input port to wait for later processing.",
      "B": "Packets must queue in the buffer, causing queueing delay and possibly being dropped when the buffer is full.",
      "C": "The router automatically increases the output port's link rate accordingly.",
      "D": "Packets are redirected to any other idle output port."
    },
    "answer": "B",
    "explanation": "<strong>Đáp án đúng: B.</strong> Khi tốc độ chuyển mạch gói tới một cổng ra vượt quá tốc độ truyền của liên kết gắn với cổng đó, các gói tin buộc phải xếp hàng trong bộ đệm cổng ra (<em>output port buffer</em>). Điều này gây ra <strong>trễ hàng đợi (<em>queueing delay</em>)</strong> và dẫn đến <strong>rớt gói (<em>packet loss/drop</em>)</strong> khi bộ đệm đầy (<em>buffer overflow</em>)."
  },
  {
    "id": "net-15",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 15,
    "semester": "HK252",
    "stemHtml": "Which protocol serves as the “glue” binding tens of thousands of separate Autonomous Systems together into a unified Internet?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "OSPF",
      "B": "RIP",
      "C": "BGP",
      "D": "ICMP"
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C.</strong> <strong>BGP</strong> (<em>Border Gateway Protocol</em>) được Kurose &amp; Ross gọi là “chất keo” (<em>the glue</em>) gắn kết hàng chục nghìn Hệ tự trị (<em>Autonomous Systems – AS</em>) độc lập lại thành mạng Internet thống nhất.<br><ul><li><strong>A, B sai:</strong> <em>OSPF</em> và <em>RIP</em> là các giao thức định tuyến nội AS (<em>intra-AS routing protocols</em>).</li><li><strong>D sai:</strong> <em>ICMP</em> là giao thức báo lỗi và chẩn đoán mạng.</li></ul>"
  },
  {
    "id": "net-16",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 16,
    "semester": "HK252",
    "stemHtml": "Which addressing mechanism eliminates the concept of address classes, allowing a network prefix of arbitrary length and thus more flexible subnetting?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "CIDR",
      "B": "NAT",
      "C": "DHCP",
      "D": "ARP"
    },
    "answer": "A",
    "explanation": "<strong>Đáp án đúng: A.</strong> <strong>CIDR</strong> (<em>Classless Inter-Domain Routing</em>) loại bỏ hoàn toàn khái niệm lớp địa chỉ cố định (Class A/B/C), sử dụng định dạng <code>a.b.c.d/x</code> với độ dài tiền tố mạng (<em>prefix length</em>) $x$ tùy ý từ $0$ đến $32$, cho phép chia mạng con linh hoạt và gộp tuyến (<em>route aggregation</em>)."
  },
  {
    "id": "net-17",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 17,
    "semester": "HK252",
    "stemHtml": "Which algorithm does a router running a Link State routing algorithm use to compute the shortest-path tree from itself to every destination network?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Bellman-Ford",
      "B": "Dijkstra",
      "C": "Round Robin",
      "D": "Longest Prefix Matching"
    },
    "answer": "B",
    "explanation": "<strong>Đáp án đúng: B.</strong> Trong thuật toán định tuyến trạng thái liên kết (<strong><em>Link State routing</em></strong>), mỗi router biết toàn bộ tôpô và chi phí các liên kết rồi chạy thuật toán <strong>Dijkstra</strong> để tính cây đường đi ngắn nhất (<em>shortest-path tree</em>) từ chính nó tới mọi đích.<br><ul><li><strong>A sai:</strong> <em>Bellman-Ford</em> dùng cho <em>Distance Vector</em>.</li><li><strong>C sai:</strong> <em>Round Robin</em> là thuật toán lập lịch gói tin (<em>packet scheduling</em>).</li><li><strong>D sai:</strong> <em>Longest Prefix Matching</em> là quy tắc tra cứu bảng chuyển tiếp.</li></ul>"
  },
  {
    "id": "net-18",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 18,
    "semester": "HK252",
    "stemHtml": "Before forwarding a packet, a router must decide which interface the packet should leave through. Where is this decision looked up?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Routing Protocol.",
      "B": "Forwarding Table.",
      "C": "Output port buffer queue.",
      "D": "ARP cache."
    },
    "answer": "B",
    "explanation": "<strong>Đáp án đúng: B.</strong> Trước khi chuyển tiếp gói tin, router tra cứu quyết định cổng ra (<em>outgoing interface</em>) tại <strong>bảng chuyển tiếp (<em>Forwarding Table</em>)</strong> trong mặt phẳng dữ liệu (<em>data plane</em>). Giao thức định tuyến (<em>routing protocol</em>) nằm ở mặt phẳng điều khiển (<em>control plane</em>) và chỉ có nhiệm vụ tính toán để xây dựng bảng này."
  },
  {
    "id": "net-19",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 19,
    "semester": "HK252",
    "stemHtml": "A BGP router receives multiple different routes leading to the same destination network. Which attribute is compared first in the route selection process?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "<code>AS-PATH</code>.",
      "B": "<code>NEXT-HOP</code>.",
      "C": "<code>LOCAL-PREF</code>.",
      "D": "<code>MED</code>."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C.</strong> Trong quy trình lựa chọn tuyến của <strong>BGP</strong> (Kurose &amp; Ross 9e), thuộc tính được so sánh <strong>đầu tiên</strong> (ưu tiên cao nhất) là <strong><code>LOCAL-PREF</code></strong> (<em>local preference</em>, do quản trị viên AS thiết lập theo chính sách định tuyến). Nếu hòa mới xét tiếp lần lượt: <code>AS-PATH</code> ngắn nhất → <em>hot-potato routing</em> (tới <code>NEXT-HOP</code> gần nhất trong AS) → các tiêu chí phá hòa tiếp theo (như <em>BGP identifier</em>)."
  },
  {
    "id": "net-20",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 20,
    "semester": "HK252",
    "stemHtml": "Distance Vector routing algorithms rely on a recursive equation to find the least cost from one node to all other nodes. What is this equation called?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Bellman-Ford equation.",
      "B": "Dijkstra equation.",
      "C": "Little's law.",
      "D": "Nyquist theorem."
    },
    "answer": "A",
    "explanation": "<strong>Đáp án đúng: A.</strong> Định tuyến Distance Vector sử dụng <strong>phương trình Bellman-Ford</strong> (<em>Bellman-Ford equation</em>) mang tính đệ quy để tìm chi phí đường đi nhỏ nhất:<br>$d_x(y) = \\min_v \\{ c(x, v) + d_v(y) \\}$<br>trong đó $c(x, v)$ là chi phí liên kết trực tiếp từ $x$ đến hàng xóm $v$, còn $d_v(y)$ là chi phí nhỏ nhất ước lượng từ $v$ đến đích $y$."
  },
  {
    "id": "net-21",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 21,
    "semester": "HK252",
    "stemHtml": "Compared to dynamic routing, what advantage does static routing have?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Automatically adapts whenever the network topology changes.",
      "B": "Requires no manual configuration at all.",
      "C": "Saves processing resources because the router does not need to run a dynamic routing protocol.",
      "D": "Always guarantees selecting the optimal route."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C.</strong> Ưu điểm nổi bật của <strong>định tuyến tĩnh (<em>static routing</em>)</strong> so với định tuyến động là <strong>tiết kiệm tài nguyên xử lý</strong> (CPU, bộ nhớ và băng thông) do router không phải chạy giao thức định tuyến động hay trao đổi các bản tin cập nhật liên tục.<br><ul><li><strong>A, B, D sai:</strong> Định tuyến tĩnh phải cấu hình thủ công, không tự thích nghi khi tôpô thay đổi và không luôn đảm bảo đường đi tối ưu.</li></ul>"
  },
  {
    "id": "net-22",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 22,
    "semester": "HK252",
    "stemHtml": "The Internet is formed by many Autonomous Systems belonging to different organizations. Which protocol is responsible for exchanging routing information <strong>between</strong> Autonomous Systems?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "OSPF.",
      "B": "RIP.",
      "C": "IS-IS.",
      "D": "BGP."
    },
    "answer": "D",
    "explanation": "<strong>Đáp án đúng: D.</strong> Giao thức định tuyến liên hệ tự trị (<em>inter-AS routing protocol</em>) chịu trách nhiệm trao đổi thông tin định tuyến <strong>giữa</strong> các Hệ tự trị (AS) là <strong>BGP</strong> (<em>Border Gateway Protocol</em>). Các giao thức <em>OSPF</em>, <em>RIP</em> và <em>IS-IS</em> đều là giao thức định tuyến nội AS (<em>intra-AS</em>)."
  },
  {
    "id": "net-23",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 23,
    "semester": "HK251",
    "stemHtml": "In Link State Routing, if a link between two routers continuously changes state in the shortest-path calculation results, what could be the cause?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "The router does not use Dijkstra's algorithm.",
      "B": "Packets are completely lost in the network.",
      "C": "Continuously changing link costs cause route oscillation.",
      "D": "All routers use the same IP address."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C.</strong> Trong <strong>Link State routing</strong>, nếu chi phí liên kết được đặt phụ thuộc trực tiếp vào lưu lượng/tải tức thời (<em>congestion-sensitive link cost</em>), khi một đường có tải thấp mọi router sẽ đồng loạt chuyển lưu lượng sang đó làm nó tắc nghẽn và tăng chi phí, rồi tất cả lại đồng loạt chuyển ngược lại. Hiện tượng này gọi là <strong>dao động tuyến (<em>route oscillation</em>)</strong>."
  },
  {
    "id": "net-24",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 24,
    "semester": "HK251",
    "stemHtml": "In a Cisco router, to which plane does the function of forwarding packets based on the forwarding table belong?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Control Plane.",
      "B": "Management Plane.",
      "C": "Application Plane.",
      "D": "Data Plane."
    },
    "answer": "D",
    "explanation": "<strong>Đáp án đúng: D.</strong> Chức năng <strong>chuyển tiếp gói tin (<em>forwarding</em>)</strong> cục bộ tại mỗi router dựa trên bảng chuyển tiếp thuộc về <strong>Mặt phẳng dữ liệu (<em>Data Plane</em>)</strong>.<br><ul><li><strong>A sai:</strong> <em>Control Plane</em> tính toán đường đi và xây dựng bảng chuyển tiếp (qua giao thức định tuyến hoặc SDN controller).</li><li><strong>B sai:</strong> <em>Management Plane</em> phục vụ cấu hình, giám sát thiết bị (SSH, SNMP, v.v.).</li><li><strong>C sai:</strong> Không có “Application Plane” trong mô hình kiến trúc router chuẩn của Kurose &amp; Ross.</li></ul>"
  },
  {
    "id": "net-25",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 25,
    "semester": "HK251",
    "stemHtml": "What is the main goal of Route Aggregation in IP routing?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "To increase the number of usable IP addresses.",
      "B": "To increase the data transmission rate on a link.",
      "C": "To reduce the size of the routing table by combining multiple routes.",
      "D": "To eliminate the need to use routers in the network."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C.</strong> Mục tiêu chính của <strong>gộp tuyến (<em>route aggregation</em> / <em>supernetting</em>)</strong> là gộp nhiều tiền tố mạng CIDR liền kề thành một tiền tố chung ngắn hơn, từ đó <strong>giảm kích thước bảng định tuyến/chuyển tiếp</strong> (tiết kiệm bộ nhớ, tăng tốc độ tra cứu LPM) và giảm lưu lượng quảng bá định tuyến."
  },
  {
    "id": "net-26",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 26,
    "semester": "HK251",
    "stemHtml": "When a router has multiple routes matching the destination IP address, which principle is used to select the route?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Select the route based on the source MAC address.",
      "B": "Select the route with the smallest metric regardless of the subnet mask.",
      "C": "Select the route with the longest matching prefix for the destination IP address.",
      "D": "Select the route that was advertised first."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C.</strong> Khi bảng chuyển tiếp có nhiều mục (prefix) cùng khớp với địa chỉ IP đích, router áp dụng quy tắc <strong>khớp tiền tố dài nhất (<em>Longest Prefix Matching – LPM</em>)</strong>: chọn mục có số bit tiền tố khớp liên tiếp từ trái sang phải nhiều nhất (mặt nạ mạng cụ thể nhất)."
  },
  {
    "id": "net-27",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 27,
    "semester": "HK251",
    "stemHtml": "In a router architecture, which plane is responsible for executing packet forwarding decisions based on the forwarding table?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Control Plane.",
      "B": "Management Plane.",
      "C": "Application Plane.",
      "D": "Data Plane."
    },
    "answer": "D",
    "explanation": "<strong>Đáp án đúng: D.</strong> Thực thi quyết định chuyển tiếp gói tin từ cổng vào sang cổng ra dựa trên bảng chuyển tiếp là nhiệm vụ của <strong>Mặt phẳng dữ liệu (<em>Data Plane</em>)</strong> (hoạt động ở thang thời gian nano-giây bằng phần cứng). <em>Control Plane</em> chịu trách nhiệm định tuyến (<em>routing</em>) để tạo ra bảng chuyển tiếp đó."
  },
  {
    "id": "net-28",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 28,
    "semester": "HK251",
    "stemHtml": "The use of NAT in the Internet is considered to affect which Internet design principle?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Store-and-Forward.",
      "B": "Flooding.",
      "C": "End-to-End Principle.",
      "D": "Longest Prefix Matching."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C.</strong> Việc sử dụng <strong>NAT</strong> được xem là ảnh hưởng/vi phạm <strong>Nguyên lý đầu cuối – đầu cuối (<em>End-to-End Principle</em>)</strong> vì thiết bị mạng trung gian (tầng 3) phải kiểm tra và sửa đổi trường số cổng thuộc tầng giao vận (tầng 4), đồng thời phá vỡ tính kết nối trực tiếp hai chiều giữa các host bằng địa chỉ IP toàn cục."
  },
  {
    "id": "net-29",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 29,
    "semester": "HK251",
    "stemHtml": "A computer has the following network configuration: <table class=\"q-table\"><thead><tr><th><strong>Parameter</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td>IPv4</td><td><code>192.19.210.79</code></td></tr><tr><td>Subnet Mask</td><td><code>255.255.255.0</code></td></tr><tr><td>Gateway</td><td><code>192.19.0.1</code></td></tr></tbody></table> If the computer cannot reach the default gateway because the two addresses are not in the same subnet, which of the following changes is appropriate?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Remove the default gateway.",
      "B": "Change the IP to <code>165.254.210.79</code>.",
      "C": "Change the subnet mask to <code>192.19.0.0</code>.",
      "D": "Change the IP to <code>192.19.0.79</code>."
    },
    "answer": "D",
    "explanation": "<strong>Đáp án đúng: D.</strong> Kiểm tra xem IP máy tính và Default Gateway có cùng subnet không bằng phép <code>AND</code> bit với Subnet Mask <code>255.255.255.0</code> (<code>/24</code>):<br>• Địa chỉ mạng của host: <code>192.19.210.79 AND 255.255.255.0</code> = <code>192.19.210.0/24</code><br>• Địa chỉ mạng của gateway: <code>192.19.0.1 AND 255.255.255.0</code> = <code>192.19.0.0/24</code><br>Hai địa chỉ mạng khác nhau nên host không thể tiếp cận gateway trực tiếp trong LAN.<br><ul><li><strong>A sai:</strong> Xóa gateway sẽ làm máy không thể truy cập ra ngoài mạng nội bộ.</li><li><strong>B sai:</strong> <code>165.254.210.79</code> vẫn khác subnet với <code>192.19.0.1</code>.</li><li><strong>C sai:</strong> <code>192.19.0.0</code> không phải subnet mask hợp lệ (mask cho <code>/16</code> phải là <code>255.255.0.0</code>).</li><li><strong>D đúng:</strong> Đổi IP sang <code>192.19.0.79</code> cho địa chỉ mạng <code>192.19.0.79 AND 255.255.255.0</code> = <code>192.19.0.0/24</code>, cùng subnet với gateway <code>192.19.0.1</code>.</li></ul>",
    "sourceNoteVi": "Ở đề gốc, phương án C ghi <code>192.19.0.0</code> — đây là địa chỉ mạng, không phải subnet mask hợp lệ (subnet mask tương ứng của <code>/16</code> phải là <code>255.255.0.0</code>). Đáp án chính thức của đề là <strong>D</strong> (<code>192.19.0.79</code>)."
  },
  {
    "id": "net-30",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 30,
    "semester": "HK251",
    "stemHtml": "In Distance Vector Routing, what problem does the “count to infinity” phenomenon usually lead to?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "It speeds up network convergence.",
      "B": "It reduces the size of the routing table.",
      "C": "It causes the route metric to keep increasing and can create a routing loop.",
      "D": "It completely eliminates routing loops."
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C.</strong> Hiện tượng <strong>đếm đến vô cực (<em>count-to-infinity</em>)</strong> trong <em>Distance Vector routing</em> xảy ra khi chi phí liên kết tăng mạnh hoặc đứt liên kết (“tin xấu lan truyền chậm”): hai hoặc nhiều router liên tục dựa vào ước lượng cũ của nhau để cập nhật, khiến <strong>chi phí tuyến (<em>route metric</em>) tăng dần mãi</strong> và tạo ra <strong>vòng lặp định tuyến (<em>routing loop</em>)</strong> kéo dài."
  },
  {
    "id": "net-31",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 31,
    "semester": "HK251",
    "stemHtml": "Consider the following statements about network layer functions and internal router architecture:",
    "statements": [
      "Forwarding is a local function performed within each router, whereas routing is a network-wide function to determine paths from source to destination.",
      "Queueing can only occur at a router's output ports and never at input ports.",
      "With a bus-based switching fabric, multiple packets can be transferred simultaneously from input ports to different output ports.",
      "The classic rule of thumb for buffer sizing is $RTT \\times C$; however, with $N$ parallel TCP flows, the recommended buffer size is only about $RTT \\times C / \\sqrt{N}$."
    ],
    "postStemHtml": "How many statements are <strong>true</strong>?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "B",
    "explanation": "<strong>Đáp án đúng: B (2 phát biểu đúng: a, d).</strong><br><ul><li><strong>(a) Đúng:</strong> <em>Forwarding</em> là chức năng cục bộ trong từng router (chuyển gói từ cổng vào sang cổng ra); <em>routing</em> là chức năng toàn mạng nhằm tìm đường đi từ nguồn đến đích.</li><li><strong>(b) Sai:</strong> Hàng đợi (<em>queueing</em>) xảy ra ở <strong>cả cổng vào lẫn cổng ra</strong>. Tại cổng vào, hàng đợi xuất hiện khi tốc độ <em>switching fabric</em> không đủ nhanh hoặc do chặn đầu hàng đợi (<em>Head-of-Line (HOL) blocking</em>).</li><li><strong>(c) Sai:</strong> Với kiến trúc chuyển mạch qua <strong>bus dùng chung (<em>switching via a bus</em>)</strong>, tất cả cổng chia sẻ một bus duy nhất nên tại một thời điểm chỉ truyền được <strong>1 gói tin</strong> (muốn truyền song song cần mạng liên kết như <em>crossbar</em>).</li><li><strong>(d) Đúng:</strong> Theo quy tắc kinh nghiệm cổ điển, kích thước bộ đệm là $B = RTT \\times C$; khi có $N$ luồng TCP song song độc lập, bộ đệm khuyến nghị chỉ khoảng $B \\approx RTT \\times C / \\sqrt{N}$.</li></ul>"
  },
  {
    "id": "net-32",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 32,
    "semester": "HK251",
    "stemHtml": "Consider the following statements about IP addressing, fragmentation, and IPv6:",
    "statements": [
      "An IP address is associated with each interface rather than with a device, so a router typically has multiple IP addresses.",
      "When a datagram is fragmented, reassembly is performed at the first intermediate router with a sufficiently large MTU.",
      "The fragment offset field in the IPv4 header is measured in units of 8 bytes.",
      "The IPv6 header has a fixed size of 40 bytes, omits the checksum field, and does not allow intermediate routers to perform fragmentation."
    ],
    "postStemHtml": "How many statements are <strong>true</strong>?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C (3 phát biểu đúng: a, c, d).</strong><br><ul><li><strong>(a) Đúng:</strong> Địa chỉ IP gắn với từng <strong>giao diện mạng (<em>interface</em>)</strong> chứ không gắn với thiết bị; do router nối nhiều liên kết/subnet nên thường có nhiều địa chỉ IP.</li><li><strong>(b) Sai:</strong> Quá trình <strong>tái lắp ghép (<em>reassembly</em>)</strong> các mảnh IPv4 datagram chỉ được thực hiện tại <strong>host đích cuối cùng</strong>, <strong>không</strong> làm ở router trung gian (để giảm tải xử lý và vì các mảnh có thể đi theo các đường khác nhau).</li><li><strong>(c) Đúng:</strong> Trường <em>Fragment Offset</em> (13 bit) trong tiêu đề IPv4 tính theo <strong>đơn vị 8 byte</strong> (ví dụ độ dời byte <code>1480</code> được mã hóa thành $1480 / 8 = 185$).</li><li><strong>(d) Đúng:</strong> Tiêu đề IPv6 cố định <strong>40 byte</strong>, lược bỏ trường <em>checksum</em> để router xử lý nhanh hơn, và không cho phép router trung gian phân mảnh (nguồn tự điều chỉnh kích thước gói nếu nhận thông báo ICMPv6 quá MTU).</li></ul>"
  },
  {
    "id": "net-33",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 33,
    "semester": "HK251",
    "stemHtml": "Consider the following statements about DHCP and NAT:",
    "statements": [
      "The DHCP address assignment process consists of 4 steps: DHCP Discover, DHCP Offer, DHCP Request, and DHCP ACK.",
      "DHCP assigns only an IP address to the client; information such as the subnet mask, default gateway, and DNS server address must be configured manually.",
      "Using a 16-bit port number field, theoretically a single public IP address of a NAT can simultaneously serve up to about 65,536 connections.",
      "Because NAT hides internal addresses, an external host on the Internet can still initiate a connection to an internal host without any additional configuration."
    ],
    "postStemHtml": "How many statements are <strong>true</strong>?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "B",
    "explanation": "<strong>Đáp án đúng: B (2 phát biểu đúng: a, c).</strong><br><ul><li><strong>(a) Đúng:</strong> Quy trình cấp phát IP của DHCP gồm 4 bước (<strong>DORA</strong>): <em>DHCP Discover</em> → <em>DHCP Offer</em> → <em>DHCP Request</em> → <em>DHCP ACK</em>.</li><li><strong>(b) Sai:</strong> Ngoài địa chỉ IP, DHCP còn tự động cấp phát <strong>subnet mask</strong>, địa chỉ <strong>default gateway (first-hop router)</strong>, địa chỉ <strong>DNS server</strong> và thời gian thuê (<em>lease time</em>).</li><li><strong>(c) Đúng:</strong> Trường số cổng dài 16 bit nên có $2^{16} = 65{,}536$ giá trị cổng; về mặt lý thuyết một địa chỉ IP công cộng của NAT có thể phục vụ đồng thời khoảng <strong>65.536</strong> kết nối.</li><li><strong>(d) Sai:</strong> NAT chỉ tạo mục ánh xạ khi có gói tin khởi tạo từ mạng nội bộ đi ra, nên host ngoài Internet <strong>không thể</strong> tự khởi tạo kết nối vào host bên trong nếu không cấu hình thêm (như <em>port forwarding / static NAT</em>).</li></ul>"
  },
  {
    "id": "net-34",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 34,
    "semester": "HK251",
    "stemHtml": "Consider the following statements about the two classes of routing algorithms, Link State and Distance Vector:",
    "statements": [
      "Dijkstra's algorithm requires every node to know the complete topology and costs of all links in the network.",
      "In Distance Vector, information about decreased link costs propagates quickly, whereas information about increased link costs or link failures propagates slowly (“good news travels fast, bad news travels slow”).",
      "The poisoned reverse technique completely solves the count-to-infinity problem in all situations.",
      "In Link State, if link costs are set to depend on instantaneous load, the network can experience route oscillation."
    ],
    "postStemHtml": "How many statements are <strong>true</strong>?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "C",
    "explanation": "<strong>Đáp án đúng: C (3 phát biểu đúng: a, b, d).</strong><br><ul><li><strong>(a) Đúng:</strong> Thuật toán <strong>Dijkstra</strong> (<em>Link State</em>) là thuật toán thông tin toàn cục (<em>global</em>), yêu cầu mỗi nút biết đầy đủ tôpô và chi phí tất cả các liên kết trong mạng.</li><li><strong>(b) Đúng:</strong> Trong <em>Distance Vector</em>, thông tin giảm chi phí lan truyền nhanh còn tăng chi phí/đứt liên kết lan truyền chậm (<em>“good news travels fast, bad news travels slow”</em>).</li><li><strong>(c) Sai:</strong> Kỹ thuật <strong><em>poisoned reverse</em></strong> chỉ khắc phục được <em>count-to-infinity</em> đối với vòng lặp <strong>2 nút</strong>; nó <strong>không</strong> giải quyết triệt để trong mọi trường hợp (vẫn xảy ra với vòng lặp từ 3 nút trở lên).</li><li><strong>(d) Đúng:</strong> Trong <em>Link State</em>, nếu đặt chi phí liên kết phụ thuộc vào tải tức thời (<em>instantaneous load</em>), mạng có thể rơi vào tình trạng dao động tuyến (<em>route oscillation</em>).</li></ul>"
  },
  {
    "id": "net-35",
    "topic": "network",
    "topicLabel": "Network Layer",
    "num": 35,
    "semester": "HK251",
    "stemHtml": "Consider the following statements about BGP, SDN, and ICMP:",
    "statements": [
      "BGP exchanges routing information over a TCP connection (port 179), consisting of OPEN, UPDATE, KEEPALIVE, and NOTIFICATION messages.",
      "Hot-potato routing selects the <code>NEXT-HOP</code> router with the smallest intra-AS cost in order to push the packet out of the AS as soon as possible, without regard to the remaining path cost outside the AS.",
      "In OpenFlow, the <code>packet-in</code> message is sent by a switch to the controller when an arriving packet does not match any flow entry.",
      "The <code>traceroute</code> command operates based on ICMP “TTL expired” (type 11, code 0) messages returned by routers along the path."
    ],
    "postStemHtml": "How many statements are <strong>true</strong>?",
    "options": {
      "A": "1",
      "B": "2",
      "C": "3",
      "D": "4"
    },
    "answer": "D",
    "explanation": "<strong>Đáp án đúng: D (Cả 4 phát biểu đều đúng).</strong><br><ul><li><strong>(a) Đúng:</strong> BGP chạy trên kết nối <strong>TCP cổng <code>179</code></strong> với 4 loại bản tin: <code>OPEN</code>, <code>UPDATE</code>, <code>KEEPALIVE</code> và <code>NOTIFICATION</code>.</li><li><strong>(b) Đúng:</strong> <em>Hot-potato routing</em> chọn router <code>NEXT-HOP</code> có chi phí nội AS (<em>intra-AS cost</em>) nhỏ nhất để đẩy gói ra khỏi AS càng sớm càng tốt, không xét chi phí đường đi còn lại ngoài AS.</li><li><strong>(c) Đúng:</strong> Trong <strong>OpenFlow</strong> (SDN), khi một gói tin đến switch không khớp bất kỳ mục nào trong bảng luồng (<em>flow table</em>), switch gửi bản tin <code>packet-in</code> lên <em>controller</em>.</li><li><strong>(d) Đúng:</strong> Công cụ <code>traceroute</code> tăng dần giá trị <code>TTL</code> ($1, 2, 3, \\dots$) để các router dọc đường trả về bản tin <strong>ICMP “TTL expired” (<em>type 11, code 0</em>)</strong>, từ đó lần ra từng chặng trên đường đi.</li></ul>"
  },
  {
    "id": "link-1",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 1,
    "semester": "HK252",
    "stemHtml": "In Mobile IP, the direct routing mechanism allows data to be sent to a mobile device without passing through the home network. Which problem does this mechanism primarily solve?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Routing Loop.",
      "B": "Triangle Routing Problem.",
      "C": "Count-to-Infinity Problem.",
      "D": "Hidden Terminal Problem."
    },
    "answer": "B",
    "explanation": "Trong <strong>Mobile IP</strong>, cơ chế định tuyến gián tiếp (<em>indirect routing</em>) buộc gói tin từ nút đối ứng (<em>correspondent node</em>) đi qua <strong>mạng nhà</strong> (<em>home network</em> / <em>home agent</em>) rồi mới chuyển tiếp đến thiết bị di động ở mạng khách (<em>foreign network</em>), tạo thành đường đi vòng kém hiệu quả gọi là <strong>vấn đề định tuyến tam giác</strong> (<em>triangle routing problem</em>).<br><ul><li><strong>Đáp án B đúng:</strong> Định tuyến trực tiếp (<em>direct routing</em>) cho phép nút đối ứng truy vấn <em>home agent</em> để lấy địa chỉ tạm thời (<em>care-of address</em>) rồi gửi thẳng tới mạng khách, giải quyết trực tiếp <em>triangle routing problem</em>.</li><li><strong>A sai:</strong> Vòng lặp định tuyến (<em>routing loop</em>) là lỗi giao thức định tuyến mạng lõi.</li><li><strong>C sai:</strong> Đếm tới vô cùng (<em>count-to-infinity</em>) là nhược điểm của thuật toán vector khoảng cách (<em>distance-vector</em>).</li><li><strong>D sai:</strong> Vấn đề nút ẩn (<em>hidden terminal problem</em>) thuộc mạng không dây 802.11.</li></ul>"
  },
  {
    "id": "link-2",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 2,
    "semester": "HK252",
    "stemHtml": "Both TDM and FDM divide the capacity of a shared channel into smaller portions and allocate them separately to each node. Which category of link-layer multiple access protocols do these two techniques belong to?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Channel partitioning protocols.",
      "B": "Random access protocols.",
      "C": "Taking-turns protocols.",
      "D": "Bit error detection and correction protocols."
    },
    "answer": "A",
    "explanation": "Theo phân loại giao thức đa truy cập tầng liên kết (<em>multiple access protocols</em>) của Kurose &amp; Ross 9e, có 3 nhóm chính:<br><ul><li><strong>Giao thức phân chia kênh</strong> (<em>channel partitioning protocols</em>): chia băng thông/thời gian thành các phần cố định cho từng nút, gồm <strong>TDM</strong> (<em>Time Division Multiplexing</em>), <strong>FDM</strong> (<em>Frequency Division Multiplexing</em>) và <strong>CDMA</strong>.</li><li><strong>Giao thức truy cập ngẫu nhiên</strong> (<em>random access protocols</em>): nút truyền tự do và xử lý va chạm (ALOHA, CSMA, CSMA/CD, CSMA/CA).</li><li><strong>Giao thức luân phiên</strong> (<em>taking-turns protocols</em>): các nút lần lượt truyền theo cơ chế điều phối (<em>polling</em>, <em>token passing</em>).</li></ul>Do đó đáp án đúng là <strong>A</strong>."
  },
  {
    "id": "link-3",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 3,
    "semester": "HK252",
    "stemHtml": "An Ethernet switch receives a frame and finds that the destination MAC address <strong>already</strong> has an entry in its switch table. What will the switch do?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Flood the frame out all remaining ports to ensure it reaches the destination.",
      "B": "Forward the frame out the port listed in the corresponding entry.",
      "C": "Drop the frame because the destination address was already learned.",
      "D": "Send the frame to the default router for further routing."
    },
    "answer": "B",
    "explanation": "Switch Ethernet học địa chỉ MAC động thông qua bảng chuyển mạch (<em>switch table</em>), lưu cặp <code>(MAC address, interface, TTL)</code>.<br><ul><li>Khi địa chỉ MAC đích <strong>đã có</strong> trong bảng (<em>hit</em>), switch thực hiện chuyển tiếp có chọn lọc (<em>selective forwarding</em>): gửi frame ra đúng cổng tương ứng được ghi trong bảng (nếu cổng đó khác cổng nhận frame).</li><li><strong>Đáp án B đúng.</strong></li><li><strong>A sai:</strong> Tràn cổng (<em>flooding</em>) chỉ xảy ra khi MAC đích chưa có trong bảng hoặc là địa chỉ broadcast.</li><li><strong>C sai:</strong> Switch chỉ loại bỏ/lọc (<em>filter/drop</em>) khi cổng đích trùng với cổng frame đi vào.</li><li><strong>D sai:</strong> Switch hoạt động ở tầng liên kết (<em>Layer 2</em>), không chuyển frame tới default router chỉ vì đã học được MAC đích.</li></ul>",
    "sourceNoteVi": "Lưu ý thêm theo Kurose & Ross 9e: nếu mục địa chỉ MAC đích trong switch table trỏ về chính cổng (port) mà frame vừa đi vào, switch sẽ thực hiện lọc (filter/drop) thay vì gửi ngược frame trở lại cổng đó."
  },
  {
    "id": "link-4",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 4,
    "semester": "HK252",
    "stemHtml": "Which wired LAN technology is currently most widely used to connect computers within the same building using twisted-pair copper cable?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Token Ring",
      "B": "Ethernet",
      "C": "Bluetooth",
      "D": "ATM"
    },
    "answer": "B",
    "explanation": "<strong>Ethernet</strong> (chuẩn IEEE 802.3) là công nghệ mạng LAN có dây phổ biến nhất hiện nay, thường dùng cáp đồng xoắn đôi (<em>twisted-pair copper cable</em>, như Cat5e/Cat6) trong phạm vi tòa nhà (ngoài ra còn hỗ trợ cáp quang).<br><ul><li><strong>Đáp án B đúng.</strong></li><li><strong>A (Token Ring):</strong> công nghệ LAN cũ dùng vòng tròn token, gần như đã lỗi thời.</li><li><strong>C (Bluetooth):</strong> mạng không dây cá nhân (<em>WPAN</em>), không phải LAN có dây.</li><li><strong>D (ATM):</strong> công nghệ chuyển mạch tế bào (<em>cell switching</em>) dùng trong mạng đường trục/WAN cũ.</li></ul>"
  },
  {
    "id": "link-5",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 5,
    "semester": "HK252",
    "stemHtml": "Hosts running applications reside at the network edge. In a wireless environment, which component connects these hosts to the rest of the Internet?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "A wireless access network, where the host communicates with a base station over a wireless link.",
      "B": "A core network consisting of backbone routers of Tier-1 ISPs.",
      "C": "An Internet Exchange Point (IXP) between service providers.",
      "D": "A hierarchical DNS server system located at the service provider."
    },
    "answer": "A",
    "explanation": "Các thiết bị đầu cuối (<em>hosts</em>) chạy ứng dụng nằm ở biên mạng (<em>network edge</em>). Trong môi trường không dây, thành phần kết nối chúng vào phần còn lại của Internet là <strong>mạng truy cập không dây</strong> (<em>wireless access network</em>), nơi host giao tiếp với trạm gốc (<em>base station</em> — ví dụ Wi-Fi Access Point hoặc trạm thu phát di động) qua liên kết vô tuyến.<br><ul><li><strong>Đáp án A đúng.</strong></li><li><strong>B, C, D sai:</strong> Lõi mạng Tier-1 ISP, điểm trao đổi lưu lượng IXP và hệ thống DNS đều là hạ tầng lõi/dịch vụ, không phải lớp truy cập trực tiếp nối host không dây.</li></ul>"
  },
  {
    "id": "link-6",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 6,
    "semester": "HK252",
    "stemHtml": "Which statement accurately describes Frequency Division Multiplexing (FDM)?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "The channel bandwidth is divided into multiple sub-bands; each node is allocated a dedicated sub-band and transmits continuously on it.",
      "B": "Time is divided into frames; each node transmits only during its assigned time slot.",
      "C": "Each node is assigned a unique code, and all nodes transmit across the entire frequency band at all times.",
      "D": "Nodes take turns transmitting in an order determined by a circulating token."
    },
    "answer": "A",
    "explanation": "<strong>FDM</strong> (<em>Frequency Division Multiplexing</em> — ghép kênh phân chia theo tần số) chia tổng băng thông kênh thành nhiều băng tần con (<em>sub-bands</em>) không chồng lấn; mỗi nút được cấp riêng một băng tần con và có thể truyền liên tục trên băng tần đó.<br><ul><li><strong>Đáp án A đúng.</strong></li><li><strong>B sai:</strong> Mô tả <strong>TDM</strong> (<em>Time Division Multiplexing</em>).</li><li><strong>C sai:</strong> Mô tả <strong>CDMA</strong> (<em>Code Division Multiple Access</em>).</li><li><strong>D sai:</strong> Mô tả giao thức luân phiên dùng thẻ bài (<em>token passing</em>).</li></ul>"
  },
  {
    "id": "link-7",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 7,
    "semester": "HK252",
    "stemHtml": "In wireless networks, how does CDMA (Code Division Multiple Access) allow multiple nodes to transmit data simultaneously?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Each node is assigned a unique code; all transmit across the entire frequency band, and the receiver uses the code to separate each node's signal.",
      "B": "Each node is assigned a separate, non-overlapping frequency band.",
      "C": "Each node may transmit only during its fixed allocated time slot.",
      "D": "Whichever node holds the token is granted permission to transmit data."
    },
    "answer": "A",
    "explanation": "Trong <strong>CDMA</strong> (<em>Code Division Multiple Access</em> — đa truy cập phân chia theo mã), mỗi nút được gán một mã trực giao duy nhất (<em>unique chip code</em>). Tất cả các nút cùng truyền đồng thời trên <strong>toàn bộ băng tần</strong>; bên nhận dùng đúng mã của nút gửi để tách (<em>decode</em>) tín hiệu mong muốn khỏi tín hiệu nhiễu cộng gộp của các nút khác.<br><ul><li><strong>Đáp án A đúng.</strong></li><li><strong>B sai:</strong> Là <strong>FDM</strong>.</li><li><strong>C sai:</strong> Là <strong>TDM</strong>.</li><li><strong>D sai:</strong> Là <strong>Token Passing</strong>.</li></ul>"
  },
  {
    "id": "link-8",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 8,
    "semester": "HK252",
    "stemHtml": "Every Ethernet frame begins with a Preamble field. What is its primary purpose?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "To help the receiver synchronize its clock with the sender and recognize when the frame begins.",
      "B": "To indicate the upper-layer protocol carried in the frame's data field.",
      "C": "To detect bit errors that occur during transmission.",
      "D": "To specify the MAC address of the device that will receive the frame."
    },
    "answer": "A",
    "explanation": "Mỗi frame Ethernet bắt đầu bằng trường <strong>Preamble</strong> dài 8 byte: 7 byte đầu là <code>10101010</code> và byte thứ 8 (<em>Start Frame Delimiter — SFD</em>) là <code>10101011</code>. Mục đích chính là đánh thức bộ thu, giúp đồng bộ xung nhịp (<em>clock synchronization</em>) giữa bên gửi và bên nhận, đồng thời báo hiệu thời điểm bắt đầu frame.<br><ul><li><strong>Đáp án A đúng.</strong></li><li><strong>B sai:</strong> Nhiệm vụ của trường <code>Type</code> (xác định giao thức tầng trên như IP để phân kênh).</li><li><strong>C sai:</strong> Nhiệm vụ của trường <code>CRC</code> (<em>Cyclic Redundancy Check</em>).</li><li><strong>D sai:</strong> Nhiệm vụ của trường <code>Destination MAC address</code>.</li></ul>"
  },
  {
    "id": "link-9",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 9,
    "semester": "HK252",
    "stemHtml": "In a network with multiple switches connected in loops, the Spanning Tree Protocol is used to prevent broadcast storms. What is the main drawback of this design?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Some redundant links are blocked so their bandwidth goes unused, and the network requires convergence time whenever the topology changes.",
      "B": "Switches are forced to forward frames based on IP addresses instead of MAC addresses.",
      "C": "Every switch's MAC table must be entered manually by the administrator.",
      "D": "The network can no longer send broadcast frames to all hosts in the LAN."
    },
    "answer": "A",
    "explanation": "Khi mạng chuyển mạch có vòng lặp (<em>loops</em>), các frame broadcast có thể quay vòng vô tận gây bão broadcast (<em>broadcast storm</em>). Giao thức cây khung <strong>STP</strong> (<em>Spanning Tree Protocol</em>) khắc phục bằng cách khóa một số liên kết dự phòng để tạo cây logic không chu trình.<br><ul><li><strong>Đáp án A đúng:</strong> Nhược điểm chính là các liên kết dự phòng bị khóa nên <strong>lãng phí băng thông</strong>, và khi tô-pô mạng thay đổi, STP cần thời gian hội tụ (<em>convergence time</em>) trước khi khôi phục kết nối.</li><li><strong>B sai:</strong> Switch vẫn chuyển tiếp theo địa chỉ MAC.</li><li><strong>C sai:</strong> Bảng MAC vẫn tự học (<em>self-learning</em>), không cần nhập thủ công.</li><li><strong>D sai:</strong> Frame broadcast vẫn gửi được tới mọi host trong LAN trên cây logic đã xây dựng.</li></ul>"
  },
  {
    "id": "link-10",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 10,
    "semester": "HK252",
    "stemHtml": "Some physical media guide signal waves along a defined, human-made transmission path. Which of the following is a guided medium?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Terrestrial radio wave",
      "B": "Optical fiber",
      "C": "Satellite wave",
      "D": "Free-space infrared wave"
    },
    "answer": "B",
    "explanation": "Môi trường truyền dẫn vật lý chia làm 2 loại:<br><ul><li><strong>Phương tiện có định hướng</strong> (<em>guided media</em>): dẫn sóng theo đường truyền vật lý do con người chế tạo như cáp xoắn đôi (<em>twisted-pair</em>), cáp đồng trục (<em>coaxial cable</em>) và <strong>cáp quang</strong> (<em>optical fiber</em>).</li><li><strong>Phương tiện không định hướng</strong> (<em>unguided media</em>): sóng lan truyền tự do trong không gian như sóng vô tuyến mặt đất (A), sóng vệ tinh (C), hồng ngoại không gian tự do (D).</li></ul>Do đó đáp án đúng là <strong>B</strong>."
  },
  {
    "id": "link-11",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 11,
    "semester": "HK252",
    "stemHtml": "A 10 Mbps Ethernet node running CSMA/CD has just experienced its fifth collision and randomly chooses $k = 6$. How long must this node wait before attempting to retransmit?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "$307.2\\,\\mu\\text{s}$.",
      "B": "$204.8\\,\\mu\\text{s}$.",
      "C": "$51.2\\,\\mu\\text{s}$.",
      "D": "$614.4\\,\\mu\\text{s}$."
    },
    "answer": "A",
    "explanation": "Trong Ethernet CSMA/CD, sau lần va chạm thứ $n$, nút chọn ngẫu nhiên $k \\in \\{0, 1, \\dots, 2^n - 1\\}$ (với $n = 5$ thì $k \\in \\{0, \\dots, 31\\}$; đề cho sẵn $k = 6$) và chờ thời gian bằng $k$ lần độ dài 1 khe thời gian ($512$ bit times).<br><strong>Tính từng bước:</strong><br><ul><li>Tốc độ truyền: $R = 10\\,\\text{Mbps} = 10^7\\,\\text{bps}$.</li><li>Thời gian 1 bit (<em>bit time</em>): $t_{\\text{bit}} = \\dfrac{1}{R} = \\dfrac{1}{10^7}\\,\\text{s} = 0.1\\,\\mu\\text{s}$.</li><li>Thời gian 1 slot ($512$ bit): $t_{\\text{slot}} = 512 \\times 0.1\\,\\mu\\text{s} = 51.2\\,\\mu\\text{s}$.</li><li>Thời gian chờ với $k = 6$: $T_{\\text{wait}} = k \\times 51.2\\,\\mu\\text{s} = 6 \\times 51.2\\,\\mu\\text{s} = 307.2\\,\\mu\\text{s}$.</li></ul>Do đó đáp án đúng là <strong>A</strong>."
  },
  {
    "id": "link-12",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 12,
    "semester": "HK252",
    "stemHtml": "In the Slotted ALOHA protocol, every node may begin transmitting only at the beginning of a time slot. What is the theoretical maximum efficiency achievable by this protocol?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "$18\\%$.",
      "B": "$37\\%$.",
      "C": "$50\\%$.",
      "D": "$100\\%$."
    },
    "answer": "B",
    "explanation": "Trong <strong>Slotted ALOHA</strong>, giả sử có $N$ nút hoạt động và mỗi nút truyền trong một khe thời gian với xác suất $p$.<br><ul><li>Xác suất một khe thành công (đúng 1 nút truyền): $P_{\\text{succ}} = N p (1 - p)^{N - 1}$.</li><li>Giá trị cực đại đạt được tại $p^* = 1/N$: $\\left(1 - \\dfrac{1}{N}\\right)^{N - 1}$.</li><li>Khi $N \\to \\infty$, hiệu suất cực đại lý thuyết tiến tới $\\dfrac{1}{e} \\approx 0.3679 \\approx 37\\%$.</li></ul>(So sánh: <em>Pure ALOHA</em> chỉ đạt $\\dfrac{1}{2e} \\approx 18\\%$.) Do đó đáp án đúng là <strong>B</strong>."
  },
  {
    "id": "link-13",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 13,
    "semester": "HK252",
    "stemHtml": "An Ethernet switch receives a frame, but the frame's destination MAC address does not yet appear in its switch table. What will the switch do?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Drop the frame and do nothing else.",
      "B": "Flood the frame out all ports except the port on which it arrived.",
      "C": "Send an ICMP error message back to the source device.",
      "D": "Forward the frame to the default gateway for further processing."
    },
    "answer": "B",
    "explanation": "Khi switch Ethernet nhận frame có địa chỉ MAC đích <strong>chưa có</strong> trong bảng chuyển mạch (<em>miss</em>), nó thực hiện cơ chế tràn cổng (<em>flooding</em>): phát frame ra <strong>tất cả các cổng trừ cổng mà frame vừa đi vào</strong> để đảm bảo frame tới được đích. Đồng thời, switch vẫn ghi nhận <code>(source MAC, incoming port)</code> theo cơ chế tự học (<em>self-learning</em>).<br><ul><li><strong>Đáp án B đúng.</strong></li><li><strong>A sai:</strong> Không hủy frame khi chưa biết MAC đích.</li><li><strong>C sai:</strong> Switch Layer 2 không tạo bản tin ICMP (giao thức Layer 3).</li><li><strong>D sai:</strong> Switch không gửi frame chưa biết MAC đích lên default gateway.</li></ul>"
  },
  {
    "id": "link-14",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 14,
    "semester": "HK252",
    "stemHtml": "How many of the following statements are <strong>true</strong>?",
    "statements": [
      "In CSMA/CD, the maximum time to detect a collision depends on the round-trip propagation delay between the two farthest nodes.",
      "In Slotted ALOHA, if $N$ nodes transmit with optimal probability $p = 1/N$, the system efficiency approaches $1/e$ as $N$ approaches infinity.",
      "In CSMA/CD, binary exponential backoff means that after the $n$-th collision, a node chooses $K$ uniformly at random from $\\{0, 1, \\dots, 2^n - 1\\}$.",
      "A drawback of FDMA is wasted bandwidth when a node has no data to send while its frequency band remains locked.",
      "A drawback of token passing (taking turns) is that if the node holding the token crashes, the entire system can stall.",
      "Pure ALOHA has a higher theoretical maximum efficiency than Slotted ALOHA because it does not require time synchronization among nodes."
    ],
    "postStemHtml": "",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6"
    },
    "answer": "C",
    "explanation": "Xét từng phát biểu:<br><ul><li><strong>(a) Đúng:</strong> Thời gian tối đa để phát hiện va chạm trong CSMA/CD phụ thuộc vào độ trễ lan truyền khứ hồi (<em>round-trip propagation delay</em>, $2 d_{\\text{prop}}$) giữa hai nút xa nhất trên bus.</li><li><strong>(b) Đúng:</strong> Với $p = 1/N$, hiệu suất Slotted ALOHA là $(1 - 1/N)^{N-1} \\to 1/e \\approx 37\\%$ khi $N \\to \\infty$.</li><li><strong>(c) Đúng (theo đề bài):</strong> Cơ chế quay lui lũy thừa nhị phân (<em>binary exponential backoff</em>) chọn $K$ đều từ $\\{0, 1, \\dots, 2^n - 1\\}$ sau lần va chạm thứ $n$ (xem ghi chú về giới hạn $n = 10$ bên dưới).</li><li><strong>(d) Đúng:</strong> Nhược điểm kinh điển của FDMA là lãng phí băng thông khi một nút rảnh nhưng băng tần riêng vẫn bị khóa cho nút đó.</li><li><strong>(e) Đúng:</strong> Trong <em>token passing</em>, nếu nút đang giữ thẻ bài (<em>token</em>) bị sự cố (<em>crash</em>), cả hệ thống có thể bị treo vì không có nút nào nhận được quyền truyền.</li><li><strong>(f) Sai:</strong> <em>Pure ALOHA</em> có hiệu suất cực đại <strong>thấp hơn</strong> ($\\frac{1}{2e} \\approx 18\\%$) so với <em>Slotted ALOHA</em> ($\\frac{1}{e} \\approx 37\\%$) do khoảng dễ va chạm dài gấp đôi (2 thời gian truyền frame thay vì 1).</li></ul>Có <strong>5 phát biểu đúng</strong> → đáp án <strong>C</strong>.",
    "sourceNoteVi": "Lưu ý thêm theo Kurose & Ross 9e: ở phát biểu (c), binary exponential backoff giới hạn số mũ tối đa ở n = 10, tức K được chọn ngẫu nhiên đều trong {0, 1, ..., 2^{min(n, 10)} - 1}."
  },
  {
    "id": "link-15",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 15,
    "semester": "HK251",
    "stemHtml": "In Cisco networking equipment, how does packet processing and forwarding at a router differ from that at a host?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Routers perform forwarding in software, whereas hosts perform forwarding in hardware.",
      "B": "Both routers and hosts perform forwarding in software.",
      "C": "Cisco routers typically perform forwarding in hardware, whereas hosts perform forwarding in software.",
      "D": "Both routers and hosts perform forwarding in hardware."
    },
    "answer": "C",
    "explanation": "Trong kiến trúc thiết bị mạng Cisco (và router chuyên dụng nói chung), việc chuyển tiếp gói tin ở mặt phẳng dữ liệu (<em>data plane forwarding</em>) cần đạt thông lượng rất cao với độ trễ thấp nên thường được xử lý bằng <strong>phần cứng</strong> chuyên dụng (ASIC, TCAM, CEF). Ngược lại, máy trạm thông thường (<em>host</em>) xử lý ngăn xếp giao thức mạng và chuyển tiếp gói tin chủ yếu bằng <strong>phần mềm</strong> (<em>OS kernel</em>).<br><ul><li><strong>Đáp án C đúng.</strong></li></ul>"
  },
  {
    "id": "link-16",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 16,
    "semester": "HK251",
    "stemHtml": "In IEEE 802.11 Wi-Fi networks, the RTS/CTS mechanism is primarily used to solve which problem?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Doubling the data transmission rate.",
      "B": "Synchronizing time between devices.",
      "C": "Mitigating collisions caused by the hidden terminal problem.",
      "D": "Completely replacing the CSMA/CA mechanism."
    },
    "answer": "C",
    "explanation": "Trong Wi-Fi IEEE 802.11, hai trạm ở xa nhau có thể không nghe thấy tín hiệu của nhau (nút ẩn — <em>hidden terminal problem</em>) nhưng lại cùng gửi dữ liệu về Access Point gây va chạm. Cơ chế trao đổi khung điều khiển ngắn <strong>RTS/CTS</strong> (<em>Request to Send / Clear to Send</em>) giúp đặt trước kênh truyền (<em>reserve channel</em>) trong vùng phủ sóng của AP để giảm thiểu va chạm do nút ẩn.<br><ul><li><strong>Đáp án C đúng.</strong></li><li><strong>A, B, D sai:</strong> RTS/CTS không tăng gấp đôi tốc độ truyền, không dùng để đồng bộ thời gian và không thay thế hoàn toàn CSMA/CA (chỉ hỗ trợ bổ sung).</li></ul>"
  },
  {
    "id": "link-17",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 17,
    "semester": "HK251",
    "stemHtml": "In Wi-Fi Infrastructure mode, through which component do wireless devices exchange data?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Another end device.",
      "B": "Access Point.",
      "C": "Hub.",
      "D": "Modem."
    },
    "answer": "B",
    "explanation": "Ở chế độ hạ tầng (<em>Infrastructure mode</em>) của Wi-Fi 802.11, mọi thiết bị không dây đều liên kết với một trạm gốc gọi là <strong>Access Point (AP)</strong> tạo thành một BSS (<em>Basic Service Set</em>) và trao đổi dữ liệu thông qua AP (khác với chế độ <em>ad-hoc</em> kết nối trực tiếp ngang hàng).<br><ul><li><strong>Đáp án B đúng.</strong></li></ul>"
  },
  {
    "id": "link-18",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 18,
    "semester": "HK251",
    "stemHtml": "Why does IEEE 802.11 Wi-Fi use Collision Avoidance rather than Collision Detection like traditional Ethernet?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Collisions cannot occur in Wi-Fi.",
      "B": "Collisions occur only in wired networks.",
      "C": "Wi-Fi devices have difficulty detecting collisions while transmitting due to fading, noise, and hidden terminals.",
      "D": "Wi-Fi does not use a medium access control mechanism."
    },
    "answer": "C",
    "explanation": "IEEE 802.11 dùng <strong>CSMA/CA</strong> (<em>Collision Avoidance</em> — tránh va chạm) thay vì <strong>CSMA/CD</strong> (<em>Collision Detection</em> — phát hiện va chạm) như Ethernet có dây truyền thống vì hai lý do chính:<br><ul><li>Tín hiệu phát đi mạnh hơn rất nhiều so với tín hiệu thu bị suy hao (<em>fading</em>) và nhiễu (<em>noise</em>), khiến việc vừa phát vừa nghe để phát hiện va chạm trở nên cực kỳ khó khăn và tốn kém.</li><li>Hiện tượng nút ẩn (<em>hidden terminals</em>) khiến bên gửi có thể không nghe thấy va chạm dù va chạm vẫn xảy ra tại bên nhận.</li></ul>Do đó đáp án đúng là <strong>C</strong>."
  },
  {
    "id": "link-19",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 19,
    "semester": "HK251",
    "stemHtml": "When a host wants to send a datagram to a host outside its own subnet, which destination MAC address will the first Ethernet frame use?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "MAC address of the destination host.",
      "B": "Broadcast MAC address.",
      "C": "MAC address of the default gateway.",
      "D": "MAC address of the switch."
    },
    "answer": "C",
    "explanation": "Nguyên tắc đóng gói qua các chặng: <strong>địa chỉ IP</strong> có tính chất đầu-cuối (<em>end-to-end</em>), còn <strong>địa chỉ MAC</strong> chỉ có ý nghĩa từng chặng (<em>hop-by-hop</em>) trong phạm vi một subnet.<br>Khi host gửi gói tin tới đích ở <strong>khác subnet</strong>, frame Ethernet đầu tiên sẽ có:<br><ul><li><strong>Destination IP:</strong> địa chỉ IP của host đích từ xa.</li><li><strong>Destination MAC:</strong> địa chỉ MAC của <strong>default gateway</strong> (cổng router gần nhất kết nối ra ngoài subnet), lấy qua giao thức ARP.</li></ul>Do đó đáp án đúng là <strong>C</strong>."
  },
  {
    "id": "link-20",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 20,
    "semester": "HK251",
    "stemHtml": "Which of the following network types can be deployed over both copper cable and optical fiber?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Wi-Fi WLAN.",
      "B": "Bluetooth PAN.",
      "C": "Ethernet LAN.",
      "D": "Satellite Network."
    },
    "answer": "C",
    "explanation": "<strong>Ethernet LAN</strong> (IEEE 802.3) là công nghệ mạng có thể triển khai linh hoạt trên cả cáp đồng xoắn đôi (<em>copper twisted-pair</em>, ví dụ 100BASE-TX, 1000BASE-T) lẫn cáp quang (<em>optical fiber</em>, ví dụ 1000BASE-LX, 10GBASE-SR).<br><ul><li><strong>Đáp án C đúng.</strong></li><li><strong>A (Wi-Fi WLAN), B (Bluetooth PAN), D (Satellite Network):</strong> đều sử dụng sóng vô tuyến không dây (<em>unguided media</em>).</li></ul>"
  },
  {
    "id": "link-21",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 21,
    "semester": "HK251",
    "stemHtml": "What is the main reason IEEE 802.11 Wi-Fi cannot use Collision Detection (CD) like Ethernet?",
    "statements": [],
    "postStemHtml": "",
    "options": {
      "A": "Collisions do not occur during transmission in Wi-Fi.",
      "B": "Collisions occur only when using network cables.",
      "C": "Fading and hidden terminals make it difficult for a device to detect collisions while transmitting.",
      "D": "Wi-Fi uses token passing to access the channel."
    },
    "answer": "C",
    "explanation": "Tương tự câu 18, Wi-Fi IEEE 802.11 không thể triển khai phát hiện va chạm (<strong>CD</strong> — <em>Collision Detection</em>) hiệu quả như Ethernet vì tín hiệu vô tuyến bị <strong>suy hao</strong> (<em>fading</em>) mạnh (tín hiệu phát lấn át tín hiệu thu) và tồn tại hiện tượng <strong>nút ẩn</strong> (<em>hidden terminals</em>), khiến trạm gửi khó phát hiện va chạm trong lúc đang truyền.<br><ul><li><strong>Đáp án C đúng.</strong></li><li><strong>A, B sai:</strong> Va chạm vẫn xảy ra trong Wi-Fi.</li><li><strong>D sai:</strong> Wi-Fi dùng CSMA/CA, không dùng token passing.</li></ul>"
  },
  {
    "id": "link-22",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 22,
    "semester": "HK251",
    "stemHtml": "How many of the following statements are <strong>true</strong>?",
    "statements": [
      "Error detection at the Link Layer operates per frame and on each link, unlike the end-to-end mechanism at the Transport Layer.",
      "Both TDMA and FDMA share a channel by partitioning resources in time or frequency for each node.",
      "The theoretical maximum efficiency of Slotted ALOHA is $1/e \\approx 37\\%$.",
      "CSMA reduces but does not completely eliminate collisions.",
      "In CSMA/CD, a node waits a random time interval according to binary exponential backoff before retransmitting.",
      "Taking-turns protocols such as Polling and Token Passing help avoid collisions and limit idle channel time."
    ],
    "postStemHtml": "",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6"
    },
    "answer": "D",
    "explanation": "Xét từng phát biểu:<br><ul><li><strong>(a) Đúng:</strong> Phát hiện lỗi tầng liên kết (<em>link-layer error detection</em>, như CRC) hoạt động theo từng frame trên từng chặng liên kết, khác với checksum tầng giao vận (<em>transport layer</em>) mang tính đầu-cuối (<em>end-to-end</em>).</li><li><strong>(b) Đúng:</strong> TDMA phân chia thời gian (<em>time slots</em>), FDMA phân chia tần số (<em>frequency bands</em>).</li><li><strong>(c) Đúng:</strong> Hiệu suất cực đại lý thuyết của Slotted ALOHA là $1/e \\approx 37\\%$.</li><li><strong>(d) Đúng:</strong> CSMA nghe đường truyền trước khi gửi giúp giảm va chạm nhưng không loại bỏ hoàn toàn do độ trễ lan truyền (<em>propagation delay</em>) khác 0.</li><li><strong>(e) Đúng:</strong> Trong CSMA/CD, nút chờ ngẫu nhiên theo <em>binary exponential backoff</em> trước khi truyền lại.</li><li><strong>(f) Đúng:</strong> Các giao thức luân phiên (<em>taking-turns</em>) như <em>Polling</em> và <em>Token Passing</em> tránh được va chạm và hạn chế thời gian kênh bị bỏ trống khi nhiều nút có dữ liệu.</li></ul>Cả <strong>6 phát biểu đều đúng</strong> → đáp án <strong>D</strong>."
  },
  {
    "id": "link-23",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 23,
    "semester": "HK251",
    "stemHtml": "How many of the following statements are <strong>true</strong>? Suppose a LAN has 3 hosts A, B, and C on the same subnet, connected via 1 switch. Host A's ARP table is initially empty. Host A wants to send 1 IP packet to host C.",
    "statements": [
      "Because A's ARP table is empty, A must send a broadcast ARP Request (destination MAC address <code>FF:FF:FF:FF:FF:FF</code>) asking “what is the MAC address of C?”",
      "Only host C sends an ARP Reply to A, while host B discards the ARP Request even though it receives it.",
      "The ARP Reply from C to A is a unicast packet (sent directly to A's MAC address) rather than a broadcast.",
      "After receiving the ARP Reply, A stores the pair (C's IP, C's MAC) in A's ARP table, while B and C also automatically update their ARP tables with A's information without being queried.",
      "When A sends the IP packet to C, A encapsulates the packet with destination IP address equal to C's IP and destination MAC address equal to C's MAC.",
      "If A immediately wants to send another packet to C afterward, A must send another ARP Request because ARP does not maintain a cache."
    ],
    "postStemHtml": "",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6"
    },
    "answer": "C",
    "explanation": "Xét từng phát biểu (mạng LAN có A, B, C cùng subnet nối qua 1 switch; bảng ARP của A ban đầu rỗng; A gửi 1 gói IP tới C):<br><ul><li><strong>(a) Đúng:</strong> Do chưa biết MAC của C, A gửi broadcast <em>ARP Request</em> tới địa chỉ MAC <code>FF:FF:FF:FF:FF:FF</code> để hỏi địa chỉ MAC ứng với IP của C.</li><li><strong>(b) Đúng:</strong> Chỉ C có IP khớp với truy vấn mới trả lời <em>ARP Reply</em>; B nhận được broadcast nhưng bỏ qua gói tin.</li><li><strong>(c) Đúng:</strong> <em>ARP Reply</em> từ C gửi về A là gói <strong>unicast</strong> (đích là địa chỉ MAC của A).</li><li><strong>(d) Sai (theo chuẩn Kurose &amp; Ross 9e):</strong> A lưu cặp <code>(IP_C, MAC_C)</code> vào bảng ARP khi nhận <em>ARP Reply</em>, nhưng theo hành vi ARP chuẩn trong giáo trình, host B bỏ qua <em>ARP Request</em> mà không tự cập nhật bảng ARP của mình (và không phải cả B lẫn C đều tự động cập nhật thông tin của A khi không được truy vấn).</li><li><strong>(e) Đúng:</strong> Vì cùng subnet, A đóng gói gói tin với IP đích là IP của C và MAC đích là MAC của C.</li><li><strong>(f) Sai:</strong> ARP có lưu bộ nhớ đệm (<em>ARP cache</em>) kèm thời gian sống TTL (thường khoảng 20 phút trong giáo trình), nên A không cần gửi lại <em>ARP Request</em> cho gói tin ngay sau đó.</li></ul><strong>Kết luận theo giáo trình:</strong> 4 phát biểu đúng là (a), (b), (c), (e) → <strong>B (4)</strong>; đáp án gốc của đề ghi <strong>C (5)</strong> (xem ghi chú nguồn).",
    "sourceNoteVi": "Đáp án gốc ghi C (5), nhưng theo giáo trình Kurose & Ross 9e chỉ có 4 phát biểu đúng (B) là (a), (b), (c) và (e). Phát biểu (f) sai vì ARP có lưu cache kèm timeout (TTL); phát biểu (d) sai vì theo hành vi ARP chuẩn, host B bỏ qua request mà không tự cập nhật bảng ARP (thay vì cả B và C đều tự động cập nhật khi không được hỏi)."
  },
  {
    "id": "link-24",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 24,
    "semester": "HK251",
    "stemHtml": "How many of the following statements are <strong>true</strong>?",
    "statements": [
      "In a bus topology, all nodes share a single collision domain, whereas in a switched topology, each “spoke” is a separate collision domain.",
      "The Preamble in an Ethernet frame consists of 7 initial bytes of <code>10101010</code> and a final byte of <code>10101011</code>, primarily to synchronize the sender and receiver clocks rather than carry data.",
      "If the destination MAC address in a frame does not match the adapter's MAC address and is not the broadcast address, the adapter still passes the frame up to the network layer for further checking.",
      "The “type” field in an Ethernet frame identifies the upper-layer protocol (such as IP, IPX, etc.) for demultiplexing at the receiver.",
      "Ethernet is connectionless and unreliable, meaning that if CRC detects an error, the receiver sends a NAK to ask the sender to retransmit the frame.",
      "Ethernet's MAC protocol is unslotted CSMA/CD with binary backoff, meaning nodes do not need to synchronize to fixed time slots as in Slotted ALOHA."
    ],
    "postStemHtml": "",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6"
    },
    "answer": "C",
    "explanation": "Xét từng phát biểu về Ethernet:<br><ul><li><strong>(a) Đúng:</strong> Trong tô-pô bus, mọi nút dùng chung 1 miền va chạm (<em>collision domain</em>); trong mạng dùng switch, mỗi nhánh nối tới cổng switch là một miền va chạm riêng.</li><li><strong>(b) Đúng:</strong> Trường <em>Preamble</em> gồm 7 byte <code>10101010</code> và 1 byte cuối <code>10101011</code> (SFD), dùng để đồng bộ xung nhịp giữa bên gửi và bên nhận.</li><li><strong>(c) Sai:</strong> Nếu địa chỉ MAC đích của frame không trùng địa chỉ của adapter (NIC) và không phải broadcast, NIC sẽ <strong>loại bỏ</strong> frame ngay ở tầng liên kết, <strong>không</strong> đẩy lên tầng mạng.</li><li><strong>(d) Đúng:</strong> Trường <code>Type</code> xác định giao thức tầng trên (IP, IPX, v.v.) để phân kênh (<em>demultiplexing</em>) tại bên nhận.</li><li><strong>(e) Sai:</strong> Ethernet không kết nối (<em>connectionless</em>) và không tin cậy (<em>unreliable</em>): nếu CRC phát hiện lỗi bit, bên nhận chỉ <strong>âm thầm hủy frame</strong> và <strong>không</strong> gửi NAK yêu cầu gửi lại.</li><li><strong>(f) Đúng:</strong> Giao thức MAC của Ethernet là <em>unslotted CSMA/CD</em> kết hợp <em>binary exponential backoff</em>, không cần đồng bộ khe thời gian cố định như Slotted ALOHA.</li></ul><strong>Kết luận theo giáo trình:</strong> 4 phát biểu đúng là (a), (b), (d), (f) → <strong>B (4)</strong>; đáp án gốc của đề ghi <strong>C (5)</strong> (xem ghi chú nguồn).",
    "sourceNoteVi": "Đáp án gốc ghi C (5), nhưng theo giáo trình Kurose & Ross 9e chỉ có 4 phát biểu đúng (B) là (a), (b), (d) và (f). Phát biểu (c) sai vì NIC loại bỏ frame có MAC đích không khớp địa chỉ của mình lẫn broadcast; phát biểu (e) sai vì Ethernet âm thầm hủy frame lỗi CRC và không gửi NAK."
  },
  {
    "id": "link-25",
    "topic": "link_wireless",
    "topicLabel": "Link Layer & Wireless",
    "num": 25,
    "semester": "HK251",
    "stemHtml": "How many of the following statements are <strong>true</strong>?",
    "statements": [
      "In 802.11, a sender may transmit a frame only after sensing the channel idle for a DIFS interval, and the receiver must wait SIFS (shorter than DIFS) before sending an ACK to ensure the ACK has priority over other waiting data frames.",
      "802.11 does not have collision detection (CD) like Ethernet because the transmitted signal is very strong while the received signal is very weak due to fading, so a node cannot transmit and listen simultaneously to detect collisions.",
      "The RTS-CTS mechanism completely eliminates all collisions in the network, including collisions between RTS frames sent simultaneously by multiple nodes.",
      "In an 802.11 frame, Address 3 stores the MAC address of the router interface to which the AP connects, supporting conversion between 802.11 and 802.3 Ethernet frames.",
      "When host H1 moves from one BSS to another within the same subnet, the switch automatically updates H1's location (interface) through self-learning when it receives a new frame from H1, without H1 having to change its IP address.",
      "In Bluetooth, the master device contends with client devices for permission to transmit data similarly to CSMA, rather than actively polling the clients."
    ],
    "postStemHtml": "",
    "options": {
      "A": "3",
      "B": "4",
      "C": "5",
      "D": "6"
    },
    "answer": "C",
    "explanation": "Xét từng phát biểu về IEEE 802.11 Wi-Fi và Bluetooth:<br><ul><li><strong>(a) Đúng:</strong> Trong 802.11, nút gửi chỉ truyền frame sau khi nghe kênh rảnh đủ khoảng <strong>DIFS</strong>; nút nhận chỉ chờ <strong>SIFS</strong> (ngắn hơn DIFS) trước khi gửi ACK để ACK được ưu tiên chiếm kênh trước các frame dữ liệu khác đang chờ.</li><li><strong>(b) Đúng:</strong> Do tín hiệu phát rất mạnh còn tín hiệu thu yếu vì suy hao (<em>fading</em>), nút không thể vừa phát vừa nghe để phát hiện va chạm (<em>CD</em>).</li><li><strong>(c) Sai:</strong> Cơ chế <strong>RTS-CTS</strong> chỉ giảm thiểu va chạm frame dữ liệu do nút ẩn; bản thân các frame RTS vẫn có thể va chạm nếu nhiều nút gửi RTS đồng thời, nên không loại bỏ hoàn toàn mọi va chạm.</li><li><strong>(d) Đúng:</strong> Trong frame 802.11 (gửi qua AP), trường <code>Address 3</code> lưu địa chỉ MAC cổng router mà AP nối vào, phục vụ chuyển đổi giữa frame 802.11 và frame 802.3 Ethernet.</li><li><strong>(e) Đúng:</strong> Khi host H1 di chuyển giữa hai BSS trong cùng một subnet, switch tự cập nhật cổng của H1 qua cơ chế tự học (<em>self-learning</em>) ngay khi nhận frame mới từ H1, mà H1 không cần đổi địa chỉ IP.</li><li><strong>(f) Sai:</strong> Trong <strong>Bluetooth</strong>, thiết bị chủ (<em>master</em>) chủ động <strong>thăm dò</strong> (<em>polling</em>) các thiết bị khách (<em>client</em>) để cấp quyền truyền theo khe TDM, chứ không tranh chấp kênh theo kiểu CSMA.</li></ul><strong>Kết luận theo giáo trình:</strong> 4 phát biểu đúng là (a), (b), (d), (e) → <strong>B (4)</strong>; đáp án gốc của đề ghi <strong>C (5)</strong> (xem ghi chú nguồn).",
    "sourceNoteVi": "Đáp án gốc ghi C (5), nhưng theo giáo trình Kurose & Ross 9e chỉ có 4 phát biểu đúng (B) là (a), (b), (d) và (e). Phát biểu (c) sai vì các frame RTS vẫn có thể va chạm khi được gửi đồng thời; phát biểu (f) sai vì trong Bluetooth, master chủ động polling các client chứ không tranh chấp bằng CSMA."
  }
];
