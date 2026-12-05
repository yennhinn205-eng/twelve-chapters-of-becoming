// Founder story chapters from the supplied "Our Story" HTML document.
export type StoryPhotoId = "temple" | "gathering" | "smiles";
export type StoryTextPart = string | { strong: string };
export type StoryText = string | StoryTextPart[];
export type StoryBlock =
  | { type: "paragraph"; text: StoryText; photo?: StoryPhotoId }
  | { type: "quote"; text: StoryText; variant?: "lines" | "card" }
  | { type: "figure" }
  | { type: "pillars"; title: string; subtitle: string; items: { number: string; text: string }[] }
  | { type: "concepts"; items: { title: string; text: string }[] }
  | { type: "closing"; en: string; vi: string };
export type StoryChapter = { title: string; act: string; blocks: StoryBlock[] };

export function storyTextValue(text: StoryText): string {
  return typeof text === "string" ? text : text.map((part) => typeof part === "string" ? part : part.strong).join("");
}

export function storyBlockText(block: StoryBlock): string {
  if (block.type === "paragraph" || block.type === "quote") return storyTextValue(block.text);
  if (block.type === "pillars") return `${block.title}. ${block.items.map((item) => item.text).join(" ")}`;
  if (block.type === "concepts") return block.items.map((item) => `${item.title}: ${item.text}`).join("\n");
  if (block.type === "closing") return `${block.en}\n${block.vi}`;
  return "";
}

export const storyIntroduction = {
  title: {
    vi: "Từ trăn trở tuổi thơ đến một kiến trúc giáo dục toàn diện",
    en: "From childhood questions to a holistic educational architecture",
  },
  paragraphs: [
    {
      vi: "Life Skills & Human Development Education không ra đời từ một bản kế hoạch kinh doanh trên giấy, mà bắt đầu từ một câu hỏi rất thật của một cô nhóc năm xưa: “Tại sao mỗi đứa trẻ có một cách học và một nhịp lớn lên khác nhau, nhưng thế giới lại thường đo lường tất cả bằng cùng một khuôn mẫu?”",
      en: "Life Skills & Human Development Education did not begin with a business plan on paper, but with a heartfelt question from a little girl years ago: “Why does every child have a different way of learning and a different pace of growing, yet the world so often measures everyone against the same template?”",
    },
    {
      vi: "Sứ mệnh này không đến từ những lý thuyết xa vời. Nó khởi nguồn từ trải nghiệm thực tế của người sáng lập — từ hình ảnh một cô bé lớn lên giữa mái ấm cưu mang những đứa trẻ khó khăn, cơ nhỡ, mang theo nỗi trăn trở về sự khác biệt trong cách mỗi con người tiếp nhận tri thức, cho đến hành trình bước qua hàng trăm doanh nghiệp để thấu hiểu gốc rễ của năng lực con người.",
      en: "This mission does not come from distant theories. It is rooted in the founder’s lived experience — from a little girl growing up in a home that sheltered children facing hardship and without support, wondering about the different ways people absorb knowledge, to a journey through hundreds of businesses to understand the roots of human capability.",
    },
    {
      vi: "Chúng tôi sáng lập tổ chức này để trả lời câu hỏi đó cho cả người trẻ và những người đang trưởng thành hôm nay — bằng cách kiến tạo một nền tảng giáo dục giúp mỗi người nhận diện dấu ấn độc bản (Genius), nuôi dưỡng nội lực từ bên trong và đủ bản lĩnh để tự chủ định hướng cuộc đời mình.",
      en: "We founded this organization to answer that question for young people and those continuing to grow today — by creating an educational foundation that helps each person recognize their unique signature (Genius), nurture inner strength, and develop the courage to direct their own life with autonomy.",
    },
  ],
};

export const storyStats = [
  { value: "16", vi: "Doanh nghiệp trực tiếp làm việc", en: "Companies worked in directly" },
  { value: "52+", vi: "Mô hình kinh doanh nghiên cứu đa lĩnh vực", en: "Business models studied across industries" },
  { value: "300", vi: "Nhà sáng lập startup trò chuyện", en: "Startup founders spoken with" },
];

export const storyChapters: StoryChapter[] = [
  {
    "title": "01. Những năm tháng đầu đời",
    "act": "I",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Tuổi thơ của cô gắn với những ngày đi về giữa gia đình, trường học và một ngôi chùa cũng là mái ấm nhân đạo — nơi cưu mang và nâng đỡ những trẻ em có hoàn cảnh khó khăn, không nơi nương tựa. Gia đình vốn không dư dả, cha cô lại gặp tai nạn nên mất khả năng lao động nặng. Những biến cố ấy giúp cô sớm hiểu rằng cuộc sống không phải lúc nào cũng diễn ra theo cách mình mong muốn, từ đó rèn cho cô sự tự lập từ rất sớm."
      },
      {
        "type": "paragraph",
        "text": "Nhưng nếu hỏi điều gì ở lại sâu đậm nhất trong ký ức tuổi thơ, có lẽ không phải là những nhọc nhằn, mà là những buổi chiều gắn bó với các em nhỏ ở mái ấm chùa."
      },
      {
        "type": "paragraph",
        "text": "Cô vốn là một đứa trẻ tò mò, luôn bị cuốn hút bởi những kiến thức mới mẻ và thích tự mình tìm tòi, khám phá thế giới xung quanh. Ở mái ấm, những em nhỏ thiếu thốn tình thương và điều kiện học tập thường thích ngồi quây quần nghe cô kể chuyện — bởi những điều vốn dĩ khô khan hay khó hiểu, qua cách kể gần gũi của cô, bỗng trở nên sinh động và dễ nắm bắt hơn hẳn. Với cô, niềm vui không chỉ nằm ở lúc tự mình khám phá ra một điều hay, mà còn ở khoảnh khắc giúp các em nhỏ quanh mình cũng nhìn thấy điều thú vị và niềm vui trong việc học hỏi."
      },
      {
        "type": "paragraph",
        "text": "Chính từ những cuộc trò chuyện giản dị ở nơi nương tựa ấy, cô bắt đầu cảm nhận được sự ấm áp của việc kết nối và sẻ chia tri thức.",
        "photo": "gathering"
      },
      {
        "type": "paragraph",
        "text": "Nhưng cũng từ đó, một băn khoăn nhỏ dần nảy nở trong lòng cô."
      },
      {
        "type": "paragraph",
        "text": "Cùng là những đứa trẻ, cùng có sự tò mò và ham thích khám phá, nhưng mỗi em ở mái ấm lại có hoàn cảnh, cách tiếp nhận, nhịp độ hiểu và cách cảm nhận khác nhau. Một điều cô diễn giải theo cách này có thể khiến một em hiểu ngay lập tức, nhưng lại khiến một em nhỏ khác lúng túng."
      },
      {
        "type": "quote",
        "variant": "lines",
        "text": "“Tại sao mỗi đứa trẻ lại có một cách học khác nhau? Khi một em nhỏ chưa tiếp nhận tốt theo một cách thông thường, có phải vì em kém hơn, hay chỉ đơn giản là em đang cần một cách diễn đạt khác, một người đủ kiên nhẫn lắng nghe và một không gian vừa vặn với mình hơn?”"
      },
      {
        "type": "paragraph",
        "text": "Khi ấy, cô chưa biết đến những khái niệm như cá nhân hóa giáo dục hay khai phá tiềm năng con người. Cô cũng chưa hình dung được những câu hỏi nhỏ bé thuở ấy sau này sẽ trở thành kim chỉ nam cho cả hành trình trưởng thành của mình."
      },
      {
        "type": "paragraph",
        "text": "Cô chỉ biết rằng mình thích tìm tòi, thích biến những điều khó hiểu thành dễ hiểu để sẻ chia, và mong những em nhỏ thiếu may mắn quanh mình cũng tìm thấy niềm vui khi bước ra khám phá thế giới."
      }
    ]
  },
  {
    "title": "02. Bản ước mơ trước giờ xuất phát",
    "act": "I",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Có lẽ vì sớm đi qua những giới hạn của hoàn cảnh, cô luôn giữ trong mình một mong muốn giản dị mà bền bỉ: được tự lập và vững vàng."
      },
      {
        "type": "paragraph",
        "text": "Trước khi chính thức bước vào đời sống nghề nghiệp, cô tự viết và vẽ xuống một khung tranh thủ công những điều mình mong muốn thực hiện. Cô muốn trở thành một người phụ nữ độc lập, có tri thức, có sức khỏe và nền tảng tài chính đủ đầy để chăm lo cho gia đình, giúp những người thân yêu có cuộc sống nhẹ nhàng hơn và có điều kiện theo đuổi ước mơ của riêng họ."
      },
      {
        "type": "paragraph",
        "text": "Cô muốn rèn cho mình sự kỷ luật, mở rộng tư duy, nuôi dưỡng sự thấu cảm, đi nhiều nơi để học hỏi và từng bước hiểu rõ hơn về giới hạn của chính mình. Cô mong được học tập ở những môi trường mới, bước ra thế giới rộng lớn, trưởng thành để có thể đồng hành và truyền cảm hứng cho những người xung quanh."
      },
      {
        "type": "paragraph",
        "text": "Và giữa tất cả những dự định ấy, mong muốn làm giáo dục vẫn luôn lặng lẽ ở đó."
      },
      {
        "type": "paragraph",
        "text": "Cô mơ về những không gian nơi trẻ em và người trẻ được thoải mái học hỏi, tự do khám phá bản thân, nhận ra thế mạnh riêng và lớn lên theo đúng nhịp điệu của mình. Cô mong niềm vui khi tự mình hiểu ra một điều mới, cùng những câu chuyện từng sẻ chia với các em nhỏ thuở nào, một ngày nào đó có thể trở thành điều hữu ích cho nhiều người hơn."
      },
      {
        "type": "figure"
      },
      {
        "type": "paragraph",
        "text": "Những dòng viết và nét vẽ ngày ấy chưa có một bản kế hoạch chi tiết nào, nhưng đã phác họa rất rõ cuộc đời mà cô muốn hướng tới: một cuộc đời vừa đủ tự chủ để đứng vững, vừa đủ ấm áp để nâng đỡ và tạo ra giá trị cho người khác."
      },
      {
        "type": "paragraph",
        "text": "Khi ấy, cô chưa biết mình sẽ đi qua những môi trường nào, gặp gỡ những ai hay mất bao lâu để biến những trang giấy đó thành hiện thực. Cô chỉ biết mình muốn đi thật xa, gom nhặt thật nhiều trải nghiệm để tiếp tục hành trình sẻ chia của mình."
      },
      {
        "type": "paragraph",
        "text": "Và thế là hành trình bắt đầu."
      }
    ]
  },
  {
    "title": "03. Những năm tháng bước ra thế giới",
    "act": "I",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Khi bắt đầu đi làm, cô nhận ra thế giới bên ngoài rộng lớn và nhiều tầng lớp hơn rất nhiều so với những gì mình từng hình dung."
      },
      {
        "type": "paragraph",
        "text": "Không có sẵn một điểm tựa lớn phía sau, cô tự mình tìm kiếm cơ hội, tự gây dựng các mối quan hệ và học cách đứng vững trong những môi trường hoàn toàn mới. Song song với việc tự lo cho cuộc sống riêng, cô sớm gánh vác trách nhiệm đỡ đần gia đình."
      },
      {
        "type": "paragraph",
        "text": "Có những người bước vào đời với nhiều khoảng thời gian thảnh thơi để thử nghiệm và tìm kiếm sở thích. Còn với cô, mỗi bước đi đều gắn liền với những trách nhiệm thực tế. Điều đó rèn cho cô thói quen học nhanh, làm sâu và liên tục mở rộng khả năng của bản thân."
      },
      {
        "type": "paragraph",
        "text": "Nhưng sâu bên trong, cô chưa bao giờ chỉ tìm kiếm một công việc ổn định để dừng chân."
      },
      {
        "type": "paragraph",
        "text": "Cô tò mò về cách một doanh nghiệp được hình thành, cách một ý tưởng lớn lên thành sản phẩm, cách nguồn lực được vận hành, cách một đội ngũ phối hợp với nhau và cách mỗi quyết định ảnh hưởng đến đời sống của những con người bên trong đó. Càng làm việc, cô càng muốn nhìn thấu những mạch ngầm đang vận hành phía sau mỗi tổ chức."
      },
      {
        "type": "paragraph",
        "text": "Trong suốt hành trình ấy, cô đã trực tiếp làm việc tại 16 doanh nghiệp — trong đó có hai doanh nghiệp nước ngoài — trải qua nhiều lĩnh vực và đảm nhiệm nhiều vai trò khác nhau, từ Sales Admin, Marketing, R&D đến Nhân sự, Kinh doanh, quản lý đội nhóm và Giám đốc Sáng tạo."
      },
      {
        "type": "paragraph",
        "text": "Có những giai đoạn cô đồng thời đảm nhận công việc tại nhiều đơn vị thuộc các ngành nghề khác nhau; lúc điều phối những nhóm nhỏ tinh gọn, lúc trực tiếp dẫn dắt đội ngũ hơn hai mươi thành viên."
      },
      {
        "type": "paragraph",
        "text": "Bên cạnh công việc chính, cô có dịp nghiên cứu, phân tích và đồng hành cùng hơn 52 doanh nghiệp ở đa dạng lĩnh vực như B2B, B2C, F&B, bất động sản, xây dựng, sản xuất cho tới những mô hình vận hành phức tạp hơn. Cô cũng có cơ hội ngồi xuống trò chuyện với gần 300 nhà sáng lập startup, lắng nghe những câu chuyện về ý tưởng, sản phẩm, con người và những bài toán rất thật trên thương trường."
      },
      {
        "type": "paragraph",
        "text": "Mỗi doanh nghiệp mở ra một cách sắp xếp nguồn lực. Mỗi nhà sáng lập mang theo một góc nhìn riêng. Mỗi đội ngũ cho cô thêm một bài học về cách con người làm việc, học hỏi và cùng nhau tạo ra giá trị."
      },
      {
        "type": "paragraph",
        "text": "Đó là những năm tháng có nhịp độ rất cao. Có những quãng thời gian cô gần như không có khoảng nghỉ trọn vẹn, liên tục xoay xở với nhiều vai trò và tự học cách thích nghi nhanh nhất có thể. Một giấc ngủ đủ bốn tiếng đôi khi cũng trở thành điều hiếm hoi."
      },
      {
        "type": "paragraph",
        "text": "Nhưng chính trong những trải nghiệm dày dặn ấy, cô bắt đầu nhìn thấy những điều mà nếu chỉ đứng từ bên ngoài, có lẽ cô sẽ không bao giờ chạm tới được."
      }
    ]
  },
  {
    "title": "04. Những trăn trở về con người trong tổ chức",
    "act": "II",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Càng đi qua nhiều doanh nghiệp và gặp gỡ nhiều con người, cô càng nhận ra rằng sức sống của một tổ chức không chỉ nằm ở chiến lược, quy trình hay nguồn lực tài chính. Cách con người được lắng nghe, cách niềm tin được trao gửi và cách cơ hội được mở ra cũng ảnh hưởng sâu sắc đến sự trưởng thành của từng cá nhân."
      },
      {
        "type": "paragraph",
        "text": "Cô từng gặp nhiều người rất có năng lực nhưng chưa tìm được không gian phù hợp để bộc lộ. Có những người trực tiếp tạo ra giá trị mỗi ngày nhưng lại ít có dịp được góp tiếng nói vào chính công việc của mình. Cũng có những tập thể quy tụ nhiều cá nhân giỏi nhưng chưa thể kết nối mượt mà vì cách vận hành còn nhiều rào cản."
      },
      {
        "type": "paragraph",
        "text": "Cô cũng từng chứng kiến những tình huống mà sự tận tâm của một vài cá nhân phải gồng gánh thay cho những khoảng trống trong cách vận hành chung."
      },
      {
        "type": "quote",
        "variant": "lines",
        "text": "“Làm thế nào để sự tử tế của mỗi cá nhân không phải trở thành phương án chữa cháy tạm thời? Làm sao để xây dựng những nguyên tắc làm việc rõ ràng, minh bạch và nâng đỡ nhau, để ai cũng được bảo vệ và phát triển một cách bền vững?”"
      },
      {
        "type": "paragraph",
        "text": "Trải nghiệm ấy giúp cô nhận ra ranh giới giữa việc giúp đỡ một người vượt qua khó khăn trước mắt và việc tạo dựng một môi trường lành mạnh để họ không còn rơi vào thế chênh vênh nữa."
      },
      {
        "type": "paragraph",
        "text": "Cô hiểu rằng một tập thể chỉ thực sự vững vàng khi lòng tốt của con người được đi cùng những nguyên tắc rõ ràng, sự phân công hợp lý và tinh thần cùng chịu trách nhiệm."
      },
      {
        "type": "paragraph",
        "text": "Những câu hỏi về con người trong cô, từ đó, dần mở rộng thành những suy tư về cách xây dựng một môi trường phát triển hài hòa."
      }
    ]
  },
  {
    "title": "05. Khi năng lực cần một điểm tựa để nảy mầm",
    "act": "II",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Một trong những điều khiến cô suy ngẫm nhiều nhất là sự khác nhau về điều kiện khởi đầu giữa mỗi người."
      },
      {
        "type": "paragraph",
        "text": [
          "Qua quá trình tìm hiểu sâu hơn về ",
          {
            "strong": "Vốn nhân lực (Human Capital)"
          },
          ", ",
          {
            "strong": "Vốn văn hóa (Cultural Capital)"
          },
          " và ",
          {
            "strong": "Vốn xã hội (Social Capital)"
          },
          ", cô nhận ra rằng năng lực của một con người không tự lớn lên trong khoảng không."
        ]
      },
      {
        "type": "paragraph",
        "text": "Một người có tri thức nhưng thiếu mạng lưới kết nối có thể mất nhiều thời gian hơn để tìm thấy cơ hội phù hợp. Một người có chuyên môn nhưng chưa quen với nhịp vận hành của môi trường mới có thể lúng túng khi biến kiến thức thành kết quả. Một người có ý tưởng hay nhưng thiếu nguồn lực và những người bạn đồng hành tin cậy có thể khó đưa ý tưởng ấy bước ra đời sống."
      },
      {
        "type": "paragraph",
        "text": "Hai người có khả năng tương đương nhau chưa chắc đã có hành trình giống nhau, bởi những điều kiện nâng đỡ xung quanh họ vốn rất khác biệt."
      },
      {
        "type": "paragraph",
        "text": "Điều đó khiến cô tự nhắc mình luôn nhìn con người bằng sự thấu cảm: Trước khi nhìn vào kết quả cuối cùng của một ai đó, liệu ta đã thực sự hiểu hành trình và những điều kiện mà họ đã đi qua chưa?"
      },
      {
        "type": "paragraph",
        "text": "Cô cũng dành nhiều sự quan tâm cho những người có chiều sâu năng lực nhưng không quen với lối giao tiếp xã giao ồn ào hay những quy tắc ngầm phổ biến. Mỗi người đều có một cách hiện diện riêng, và sự khác biệt trong cách kết nối không bao giờ nên làm lu mờ giá trị thực chất bên trong họ."
      },
      {
        "type": "paragraph",
        "text": [
          "Những trải nghiệm cá nhân gắn với sự đa dạng thần kinh (",
          {
            "strong": "Neurodiversity"
          },
          "), trong đó có ",
          {
            "strong": "AuDHD"
          },
          ", càng giúp cô cảm nhận rõ hơn sự phong phú trong cách mỗi bộ não tiếp nhận thông tin, cảm xúc, học tập và sáng tạo."
        ]
      },
      {
        "type": "paragraph",
        "text": "Thay vì mong mọi người phải gồng mình giấu đi nét riêng để khớp vào một khuôn mẫu duy nhất, cô tin rằng một môi trường tốt đẹp là nơi đủ rộng mở để đón nhận nhiều cách tư duy và nhiều cách đóng góp khác nhau."
      },
      {
        "type": "paragraph",
        "text": "Cô nhận ra rằng phát triển con người không chỉ là câu chuyện khuyên mỗi cá nhân hãy cố gắng nhiều hơn — mà còn là hành trình cùng nhau tạo dựng những điều kiện thuận lợi để mỗi người được là chính mình và tỏa sáng theo cách tự nhiên nhất."
      }
    ]
  },
  {
    "title": "06. Genius – Khi mỗi người mang một dấu ấn độc bản",
    "act": "III",
    "blocks": [
      {
        "type": "paragraph",
        "text": [
          "Từ những quan sát đời thực ấy, cô ngày càng dành nhiều tâm huyết cho khái niệm ",
          {
            "strong": "Genius"
          },
          "."
        ]
      },
      {
        "type": "paragraph",
        "text": "Genius, trong cách nhìn của cô, không phải là một danh xưng xa vời chỉ dành cho những thiên tài xuất chúng. Đó là dấu ấn độc bản trong cách mỗi con người tư duy, cảm nhận, xâu chuỗi tri thức, tháo gỡ vấn đề và tạo ra giá trị cho cuộc sống."
      },
      {
        "type": "paragraph",
        "text": "Có người sâu sắc trong nghiên cứu chuyên môn. Có người nhạy bén nhận ra những mối liên kết tinh tế mà người khác dễ lướt qua. Có người giàu trí tưởng tượng sáng tạo, người lại giỏi biến ý tưởng thành những giải pháp thiết thực. Cũng có những người mang khả năng kết nối nhiều lĩnh vực tưởng chừng tách biệt để mở ra một lối đi hoàn toàn mới."
      },
      {
        "type": "paragraph",
        "text": "Cô tự hỏi: Nếu mỗi người sinh ra đều mang một cấu trúc năng lực riêng biệt, sẽ ra sao nếu ta mở rộng thước đo để trân trọng tất cả những vẻ đẹp khác nhau ấy?"
      },
      {
        "type": "paragraph",
        "text": "Có bao nhiêu người chỉ đang thiếu một chiếc chìa khóa gợi mở để nhận ra khả năng thật sự của mình? Có bao nhiêu hạt mầm ý tưởng đang chờ một mảnh đất đủ ấm để nảy nở? Và sẽ tuyệt vời biết bao nếu mỗi cá nhân không còn phải tiêu tốn quá nhiều năng lượng chỉ để gồng mình thích nghi, mà được dành trọn tâm sức để nuôi dưỡng thế mạnh tự nhiên của bản thân?"
      },
      {
        "type": "paragraph",
        "text": "Những câu hỏi ấy giúp cô nhìn Genius vượt ra ngoài phạm vi của từng cá nhân đơn lẻ."
      },
      {
        "type": "paragraph",
        "text": "Khai phá tiềm năng không chỉ là nỗ lực tự thân của một người, mà còn là sự chung tay của gia đình, nhà trường và cộng đồng trong việc lắng nghe, nhận diện và nâng niu từng hạt giống khác biệt. Một xã hội giàu sức sống là nơi mọi sắc màu năng lực đều có chỗ đứng và cơ hội đóng góp."
      }
    ]
  },
  {
    "title": "07. Synarchy – Khi những khác biệt cùng hòa điệu",
    "act": "III",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Nếu Genius giúp cô gọi tên vẻ đẹp độc bản của từng cá nhân, thì một câu hỏi tiếp theo lại mở ra: Làm thế nào để những cá nhân mang màu sắc khác biệt ấy có thể tìm thấy nhau, tin tưởng nhau và cùng kiến tạo nên những giá trị lớn hơn?"
      },
      {
        "type": "paragraph",
        "text": [
          "Đó là lúc cô tìm thấy sự đồng điệu sâu sắc với tinh thần ",
          {
            "strong": "Synarchy"
          },
          "."
        ]
      },
      {
        "type": "paragraph",
        "text": "Qua nhiều năm làm việc cùng các đội ngũ, cô nhận thấy rằng trí tuệ tập thể chỉ thực sự thăng hoa khi mỗi thành viên được tôn trọng tiếng nói chuyên môn, được trao niềm tin và có không gian chủ động đóng góp từ chính góc nhìn riêng của mình."
      },
      {
        "type": "paragraph",
        "text": "Synarchy, trong hệ tư tưởng cô theo đuổi, là nguyên lý cộng tác dựa trên sự tự chủ, tương hỗ và bổ trợ lẫn nhau giữa những chủ thể có năng lực khác biệt."
      },
      {
        "type": "paragraph",
        "text": "Một tập thể gắn kết không đòi hỏi tất cả mọi người phải suy nghĩ hay hành động giống hệt nhau. Ngược lại, một hệ thống trở nên giàu trí tuệ và linh hoạt hơn khi mỗi người được phát huy đúng sở trường; khi vai trò dẫn dắt được trao gửi dựa trên năng lực và sự thấu hiểu thực tế; khi thông tin được chia sẻ cởi mở và những người trực tiếp gắn bó với công việc được cùng tham gia kiến tạo quyết định."
      },
      {
        "type": "paragraph",
        "text": "Cô bị thu hút bởi một mô hình đồng hành nơi sự khác biệt không tạo ra khoảng cách, mà trở thành những mảnh ghép bổ sung hoàn hảo cho nhau."
      },
      {
        "type": "paragraph",
        "text": "Nếu Genius bắt đầu từ việc mỗi người thấu hiểu và nuôi dưỡng năng lực riêng của mình, thì Synarchy mở rộng những năng lực ấy thành sức mạnh đồng kiến tạo ở cấp độ cộng đồng."
      },
      {
        "type": "paragraph",
        "text": "Và nhịp cầu nối giữa hai điều ấy chính là câu hỏi cốt lõi: Con người cần nuôi dưỡng những nền tảng nội tại nào để có thể tự chủ, kết nối sâu sắc và cùng nhau xây dựng một tập thể hài hòa?"
      }
    ]
  },
  {
    "title": "08. Từ thích nghi để đi qua đến chủ động kiến tạo",
    "act": "III",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Nhìn lại chặng đường đã qua, cô biết ơn khả năng thích nghi từng giúp mình vững vàng đi qua rất nhiều thử thách."
      },
      {
        "type": "paragraph",
        "text": "Cô đã học cách đảm nhận nhiều vai trò, bước vào nhiều môi trường mới, tiếp nhận lượng tri thức lớn và linh hoạt điều chỉnh để hoàn thành tốt công việc."
      },
      {
        "type": "paragraph",
        "text": "Nhưng càng trưởng thành, cô càng nhận ra một điều tinh tế: thích nghi giỏi chưa hẳn đã là đang phát triển trọn vẹn."
      },
      {
        "type": "paragraph",
        "text": "Một người có thể rất khéo léo đáp ứng kỳ vọng của xung quanh nhưng lại vô tình rời xa những nhu cầu chân thật và bản sắc riêng của chính mình. Một người có thể bền bỉ chịu đựng áp lực trong thời gian dài, nhưng điều đó không đồng nghĩa rằng họ đang được nuôi dưỡng trong một môi trường phù hợp nhất."
      },
      {
        "type": "quote",
        "variant": "lines",
        "text": "“Khả năng biến hóa để thích nghi bên ngoài không mang lại sự tự do đích thực nếu bên trong ta vẫn thiếu không gian để thở và lớn lên đúng với bản chất của mình.”"
      },
      {
        "type": "paragraph",
        "text": "Từ đó, cô phân biệt rõ ràng hơn giữa việc cố gắng thích nghi để bước qua hoàn cảnh và việc chủ động kiến tạo những điều kiện tốt đẹp hơn để sống, học tập và cống hiến."
      },
      {
        "type": "paragraph",
        "text": "Cô nhận ra điều mình tìm kiếm không chỉ là một bến đỗ bình yên cho riêng mình. Cô mong muốn góp phần tạo dựng những không gian mở — nơi nhiều con người khác nhau đều có thể tìm thấy nhịp điệu phát triển tự nhiên và lành mạnh nhất của họ."
      },
      {
        "type": "paragraph",
        "text": "Và chính tại điểm chạm này, tất cả những trải nghiệm nghề nghiệp dày dặn bỗng kết nối trọn vẹn trở lại với trang ước mơ viết tay thuở ban đầu."
      }
    ]
  },
  {
    "title": "09. Trở về với câu hỏi đầu tiên",
    "act": "IV",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Sau nhiều năm học hỏi, trải nghiệm và quan sát các hệ thống khác nhau, cô lặng lẽ quay trở về với câu hỏi từng nảy mầm từ thời thơ ấu:"
      },
      {
        "type": "quote",
        "variant": "card",
        "text": "“Làm thế nào để mỗi người đều có cơ hội phát triển theo cách phù hợp nhất với chính mình?”"
      },
      {
        "type": "paragraph",
        "text": "Ngày trước, câu hỏi ấy hiện lên trong ánh mắt cô bé ngồi kể chuyện cho các em nhỏ không nơi nương tựa ở mái ấm chùa.",
        "photo": "smiles"
      },
      {
        "type": "paragraph",
        "text": "Sau này, câu hỏi ấy lớn dần lên qua những người bạn đồng nghiệp giàu năng lực đang tìm kiếm cơ hội, những cá nhân mang nét tư duy riêng biệt cần một môi trường thấu hiểu, và những đội ngũ đang khao khát tìm cách kết nối trí tuệ chung."
      },
      {
        "type": "paragraph",
        "text": "Nhưng lần trở về này, cô đã có trong tay sự chín chắn của trải nghiệm để nhìn câu hỏi ấy một cách thấu đáo hơn."
      },
      {
        "type": "paragraph",
        "text": "Cô hiểu rằng tiềm năng bên trong cần được đánh thức để trở thành năng lực; năng lực cần được nâng đỡ bởi những điều kiện thuận lợi để nở hoa thành giá trị. Sự trưởng thành của một cá nhân luôn song hành cùng chất lượng của môi trường mà họ đang sống và học tập."
      },
      {
        "type": "paragraph",
        "text": "Vì vậy, thay vì chỉ dừng lại ở việc trang bị một vài kỹ năng rời rạc hay hướng tới những thành tựu ngắn hạn, cô chọn bắt đầu từ gốc rễ sâu hơn: nuôi dưỡng những nền tảng giúp con người thấu hiểu bản thân, làm chủ hướng đi và tự tin kiến tạo cuộc sống của chính mình."
      }
    ]
  },
  {
    "title": "10. Life Skills & Human Development Education – Điểm khởi đầu của một hoài bão",
    "act": "IV",
    "blocks": [
      {
        "type": "paragraph",
        "text": [
          "Từ những chiêm nghiệm ấy, cô bắt đầu đặt những viên gạch đầu tiên cho định hướng ",
          {
            "strong": "Life Skills & Human Development Education"
          },
          " — Giáo dục Kỹ năng sống và Phát triển con người."
        ]
      },
      {
        "type": "paragraph",
        "text": "Cô nhận thấy việc rèn luyện con người đôi khi được chia nhỏ thành từng kỹ năng riêng lẻ như giao tiếp, quản lý thời gian, làm việc nhóm, tư duy phản biện hay giải quyết vấn đề. Những kỹ năng này đều rất cần thiết, nhưng nếu chỉ dừng lại ở các công thức hay mẹo ứng xử bên ngoài, chúng sẽ khó chạm tới chiều sâu thay đổi từ bên trong mỗi người."
      },
      {
        "type": "paragraph",
        "text": "Một người sẽ dễ dàng xây dựng những mối quan hệ lành mạnh hơn khi họ thực sự hiểu cảm xúc, nhu cầu và ranh giới của chính mình. Một người sẽ đưa ra những quyết định sáng suốt hơn khi họ có nền tảng tư duy rõ ràng và biết lắng nghe trực giác lẫn lý trí. Một người sẽ hợp tác đầy hứng khởi khi họ vững vàng trong sự tự chủ và tinh thần trách nhiệm."
      },
      {
        "type": "paragraph",
        "text": "Tất cả những năng lực ấy vốn có mối liên kết tự nhiên và cần được nuôi dưỡng trong một hành trình giáo dục liền mạch."
      },
      {
        "type": "paragraph",
        "text": [
          "Đó là lý do cô chọn ",
          {
            "strong": "Life Skills & Human Development Education"
          },
          " làm nền tảng cho chặng đường mới — một hành trình đồng hành cùng con người từ bên trong ra bên ngoài qua 7 trụ cột năng lực:"
        ]
      },
      {
        "type": "pillars",
        "title": "7 Trụ Cột Phát Triển Toàn Diện",
        "subtitle": "Từ nội tại đến cộng đồng",
        "items": [
          {
            "number": "01.",
            "text": "Thấu hiểu bản thân, nhận diện rõ đặc điểm, nhu cầu, giá trị và tiềm năng riêng."
          },
          {
            "number": "02.",
            "text": "Nuôi dưỡng năng lực nhận thức, tư duy mạch lạc và giải quyết vấn đề thực tế."
          },
          {
            "number": "03.",
            "text": "Lắng nghe, thấu hiểu và điều hòa cảm xúc, hành vi một cách nhẹ nhàng."
          },
          {
            "number": "04.",
            "text": "Xây dựng các mối quan hệ chân thành và giữ gìn ranh giới lành mạnh."
          },
          {
            "number": "05.",
            "text": "Quản trị cuộc sống, nguồn lực và những trách nhiệm cá nhân một cách chủ động."
          },
          {
            "number": "06.",
            "text": "Phát triển khả năng tự định hướng, ra quyết định và kiến tạo tương lai."
          },
          {
            "number": "07.",
            "text": "Kết nối, sẻ chia và đóng góp tích cực vào đời sống cộng đồng."
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "Cô mong giáo dục không chỉ dừng lại ở việc chỉ cho một người biết phải làm gì, mà giúp họ hiểu rõ vì sao mình lựa chọn, đủ vững vàng để bước đi và biết cách mang những điều đã học làm đẹp cho đời sống thực tế."
      }
    ]
  },
  {
    "title": "11. Hai tầng triết lý – Một định hướng phát triển",
    "act": "IV",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Cùng với sự hình thành của định hướng giáo dục, những câu hỏi theo đuổi cô suốt nhiều năm dần kết tinh thành hai tầng triết lý gắn kết chặt chẽ."
      },
      {
        "type": "paragraph",
        "text": [
          "Ở tầng tư tưởng nền tảng, ",
          {
            "strong": "Genius"
          },
          " gửi gắm niềm tin rằng mỗi con người đều mang trong mình những hạt giống tiềm năng và nét đẹp độc bản xứng đáng được nhận diện, nâng niu và biểu đạt. ",
          {
            "strong": "Synarchy"
          },
          " mở ra tầm nhìn rằng những năng lực khác biệt hoàn toàn có thể kết nối, bổ trợ và cùng nhau kiến tạo giá trị trong một cộng đồng tự chủ, tương hỗ và giàu lòng tin."
        ]
      },
      {
        "type": "paragraph",
        "text": [
          "Ở tầng phát triển thực tiễn, ",
          {
            "strong": "Human Development"
          },
          " đặt trọng tâm vào hành trình mỗi người từng bước thấu hiểu bản thân, nuôi dưỡng tiềm năng thành năng lực vững vàng và sống một cuộc đời chủ động, có ý nghĩa. Từ đó, ",
          {
            "strong": "Life Skills & Human Development Education"
          },
          " trở thành cầu nối đưa những giá trị ấy vào các chương trình học tập, trải nghiệm thực tế và những phương pháp rèn luyện gần gũi với đời sống."
        ]
      },
      {
        "type": "concepts",
        "items": [
          {
            "title": "Genius",
            "text": "Khơi mở hạt giống tiềm năng và vẻ đẹp độc bản của từng cá nhân."
          },
          {
            "title": "Human Development",
            "text": "Nuôi dưỡng tiềm năng thành năng lực sống vững vàng và quyền tự chủ."
          },
          {
            "title": "Synarchy",
            "text": "Kết nối những năng lực khác biệt thành sự cộng hưởng ấm áp của tập thể."
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "Ba mảnh ghép hòa quyện thành một định hướng thống nhất: phát triển con người không chỉ là giúp một cá nhân trở nên vững vàng hơn, mà còn là cùng nhau vun đắp một môi trường nơi nhiều người có thể cùng trưởng thành và lan tỏa điều tốt đẹp."
      }
    ]
  },
  {
    "title": "12. Một hành trình vẫn đang tiếp diễn",
    "act": "IV",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Cô bước vào hành trình này với tâm thế của một người học trò suốt đời, chứ không phải người đã nắm giữ mọi câu trả lời."
      },
      {
        "type": "paragraph",
        "text": "Phía trước vẫn còn rất nhiều điều cần tiếp tục nghiên cứu, lắng nghe, thử nghiệm và hoàn thiện. Mỗi chương trình giáo dục đều cần được xây dựng trên nền tảng tri thức vững chắc, được kiểm nghiệm qua hơi thở thực tế và liên tục tinh chỉnh để phù hợp nhất với những con người mà nó hướng tới."
      },
      {
        "type": "paragraph",
        "text": "Cô hiểu rằng một hệ sinh thái phát triển con người không thể được dệt nên chỉ bởi nỗ lực của một cá nhân đơn lẻ. Nó cần sự chung tay của những nhà giáo dục tâm huyết, những người làm nghiên cứu, các chuyên gia và một cộng đồng cùng chia sẻ niềm tin vào khả năng trưởng thành của con người."
      },
      {
        "type": "paragraph",
        "text": "Và lần này, cô chọn bước đi bằng tâm thế chủ động kiến tạo — bắt đầu từ những viên gạch nhỏ bé nhưng chân thật, biến những giá trị mình hằng ấp ủ thành hành động cụ thể mỗi ngày."
      },
      {
        "type": "paragraph",
        "text": "Từ cô bé năm nào say sưa giải nghĩa những điều mới mẻ cho các em nhỏ không nơi nương tựa ở mái ấm chùa, đến người phụ nữ đã đi qua nhiều môi trường để thấu hiểu nhịp vận hành của con người và tổ chức, hành trình ấy vẫn đang lặng lẽ tiếp nối."
      },
      {
        "type": "paragraph",
        "text": "Có những câu hỏi đã mở rộng theo năm tháng, nhưng khát vọng ban đầu vẫn nguyên vẹn như ngày đầu tiên: mỗi người đều xứng đáng có cơ hội hiểu mình, nuôi dưỡng năng lực riêng và sống một cuộc đời trọn vẹn ý nghĩa."
      },
      {
        "type": "paragraph",
        "text": "Chúng tôi không hướng đến việc tạo ra những khuôn mẫu giống nhau, cũng không đặt ra một định nghĩa thành công duy nhất cho bất kỳ ai. Chúng tôi mong muốn góp phần vun đắp những điều kiện thuận lợi để mỗi người tự tin nhận diện tiềm năng, phát triển nét đẹp độc bản, chủ động định hướng cuộc đời và tìm thấy những người đồng hành trân quý."
      },
      {
        "type": "paragraph",
        "text": "Bởi phát triển con người không chỉ là giúp ta hòa nhập tốt hơn với thế giới hiện tại, mà còn là trao cho mỗi người nội lực để cùng nhau làm cho thế giới này trở nên ấm áp và tốt đẹp hơn."
      },
      {
        "type": "closing",
        "en": "From Individual Potential to Collective Flourishing.",
        "vi": "Từ tiềm năng cá nhân đến sự phát triển thịnh vượng của cộng đồng."
      }
    ]
  }
];
