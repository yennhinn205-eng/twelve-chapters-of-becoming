import type { Language } from "./site-content";

export type PhilosophyBlock =
  | { kind: "heading"; level: number; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] };

export const philosophyArticle: Record<Language, PhilosophyBlock[]> = {
  vi: [
    {
      kind: "heading",
      level: 1,
      text: "TWO FOUNDATIONAL PHILOSOPHIES",
    },
    {
      kind: "heading",
      level: 2,
      text: "Hai tầng triết lý nền tảng",
    },
    {
      kind: "paragraph",
      text: "*Life Skills & Human Development Education*",
    },
    {
      kind: "heading",
      level: 3,
      text: "Từ nhận diện tiềm năng cá nhân đến kiến tạo hệ sinh thái phát triển con người",
    },
    {
      kind: "paragraph",
      text: "Có một câu hỏi đã theo đuổi chúng tôi trong suốt hành trình học tập, làm việc và quan sát đời sống xã hội: **Tại sao mỗi người đều có những tiềm năng riêng, nhưng không phải ai cũng có cơ hội để nhận diện, phát triển và biểu đạt những tiềm năng ấy?**",
    },
    {
      kind: "paragraph",
      text: "Trong hành trình trưởng thành, chúng tôi nhận ra rằng khả năng phát triển của một người không chỉ được quyết định bởi nỗ lực hay năng lực cá nhân. Xuất phát điểm, điều kiện kinh tế, môi trường giáo dục, mạng lưới quan hệ, nguồn lực xã hội và những cơ hội được tiếp cận đều có thể ảnh hưởng sâu sắc đến con đường phát triển của họ.",
    },
    {
      kind: "paragraph",
      text: "Qua những trải nghiệm trong nhiều môi trường làm việc và quá trình tiếp xúc với các cá nhân, doanh nghiệp, nhà sáng lập và những mô hình tổ chức khác nhau, chúng tôi dần nhận thấy một nghịch lý: xã hội luôn tìm kiếm nhân tài, nhưng không phải lúc nào cũng tạo ra những điều kiện phù hợp để các năng lực khác biệt được nhận diện và phát huy.",
    },
    {
      kind: "paragraph",
      text: "Có những người sở hữu năng lực nhưng thiếu cơ hội. Có những ý tưởng không thể phát triển vì thiếu nguồn lực. Có những cá nhân phải dành phần lớn năng lượng để thích nghi với những khuôn mẫu sẵn có, thay vì được phát triển theo cách phù hợp với cấu trúc năng lực của mình. Và cũng có những tập thể sở hữu nhiều cá nhân giỏi nhưng chưa thể phát huy trí tuệ chung vì cách tổ chức, phân quyền và cộng tác còn nhiều giới hạn.",
    },
    {
      kind: "paragraph",
      text: "Những quan sát ấy dẫn chúng tôi đến hai câu hỏi có mối liên hệ chặt chẽ:",
    },
    {
      kind: "list",
      items: [
        "Làm thế nào để mỗi người có thể nhận diện, phát triển và biểu đạt những năng lực độc bản của mình?",
        "Làm thế nào để xây dựng những hệ thống mà ở đó các năng lực khác biệt có thể kết nối, bổ trợ và cùng kiến tạo giá trị?",
      ],
    },
    {
      kind: "paragraph",
      text: "Từ hai câu hỏi này, nền tảng tư tưởng của chúng tôi được hình thành trên hai khái niệm trung tâm: **Genius và Synarchy**.",
    },
    {
      kind: "paragraph",
      text: "Đây không chỉ là những quan niệm về cá nhân hay tổ chức. Chúng thể hiện cách chúng tôi nhìn nhận tiềm năng con người, sự khác biệt và vai trò của hệ sinh thái đối với quá trình phát triển.",
    },
    {
      kind: "paragraph",
      text: "Trên nền tảng đó, chúng tôi hình thành triết lý phát triển con người (Human Development Philosophy) như một định hướng chuyển hóa tư tưởng thành thực tiễn giáo dục.",
    },
    {
      kind: "heading",
      level: 2,
      text: "I. IDEOLOGICAL PHILOSOPHY",
    },
    {
      kind: "heading",
      level: 3,
      text: "Triết lý tư tưởng: Genius & Synarchy",
    },
    {
      kind: "paragraph",
      text: "Nền tảng tư tưởng của chúng tôi được hình thành từ hai khái niệm trung tâm: **Genius và Synarchy**.",
    },
    {
      kind: "heading",
      level: 3,
      text: "1. Genius – Tiềm năng và năng lực độc bản",
    },
    {
      kind: "paragraph",
      text: "Genius không chỉ được hiểu là tài năng xuất chúng hay trí thông minh vượt trội. Trong hệ tư tưởng này, Genius đại diện cho tổ hợp những năng lực, phẩm chất, cách tư duy, phương thức nhận thức và khả năng sáng tạo mang tính độc bản của mỗi cá nhân.",
    },
    {
      kind: "paragraph",
      text: "Mỗi người có một cấu trúc năng lực và tiềm năng riêng, được hình thành từ sự tương tác giữa đặc điểm cá nhân, trải nghiệm, tri thức và môi trường sống. Sự khác biệt ấy không phải là điều cần được xóa bỏ để đưa mọi người về cùng một khuôn mẫu, mà là nguồn lực cần được nhận diện, phát triển và biểu đạt.",
    },
    {
      kind: "paragraph",
      text: "Chúng tôi cho rằng việc phát triển con người không nên chỉ hướng đến một tiêu chuẩn năng lực hay thành công duy nhất. Bởi khi một hệ thống chỉ công nhận một số dạng trí tuệ, cách tư duy hoặc phương thức đóng góp nhất định, những tiềm năng khác có thể bị bỏ qua hoặc không có cơ hội phát triển.",
    },
    {
      kind: "paragraph",
      text: "Vì vậy, khám phá Genius không phải là tìm cách trở thành một phiên bản xuất sắc hơn của người khác. Đó là quá trình hiểu được cấu trúc năng lực, phẩm chất, cách thức tư duy và phương thức tạo ra giá trị độc bản của chính mình.",
    },
    {
      kind: "paragraph",
      text: "Chúng tôi tin rằng mỗi cá nhân cần có cơ hội:",
    },
    {
      kind: "list",
      items: [
        "Nhận diện những năng lực và phẩm chất nổi trội của bản thân.",
        "Hiểu cách mình tư duy, học hỏi, cảm nhận và giải quyết vấn đề.",
        "Khám phá những lĩnh vực và môi trường phù hợp để phát triển.",
        "Mở rộng năng lực thông qua tri thức, trải nghiệm và thực hành.",
        "Tìm ra phương thức đóng góp có ý nghĩa cho bản thân và xã hội.",
      ],
    },
    {
      kind: "paragraph",
      text: "Genius không phải một danh hiệu cố định mà một người đạt được. Đó là tiềm năng có thể tiếp tục được khám phá, phát triển và biểu đạt trong những điều kiện phù hợp.",
    },
    {
      kind: "heading",
      level: 3,
      text: "2. Synarchy – Nguyên lý đồng kiến tạo",
    },
    {
      kind: "paragraph",
      text: "Synarchy thể hiện một quan niệm về sự tổ chức và cộng tác dựa trên tính độc lập, sự khác biệt và khả năng bổ trợ giữa các cá nhân.",
    },
    {
      kind: "paragraph",
      text: "Nếu Genius đặt trọng tâm vào năng lực độc bản của mỗi người, Synarchy mở rộng góc nhìn sang cách những năng lực ấy kết nối và vận hành trong một hệ thống.",
    },
    {
      kind: "paragraph",
      text: "Một tập thể không nhất thiết phải được xây dựng bằng cách khiến mọi người suy nghĩ, hành động hay phát triển giống nhau. Một hệ thống có thể trở nên giàu trí tuệ hơn khi những cá nhân sở hữu năng lực, chuyên môn và góc nhìn khác biệt có khả năng kết nối, tương hỗ và cùng kiến tạo giá trị.",
    },
    {
      kind: "paragraph",
      text: "Tuy nhiên, sự cộng tác không đơn thuần là việc tập hợp nhiều cá nhân lại với nhau. Một hệ thống đồng kiến tạo cần có những điều kiện tổ chức phù hợp, trong đó các chủ thể có khả năng tham gia, tự chủ, đóng góp và chịu trách nhiệm tương xứng với vai trò của mình.",
    },
    {
      kind: "paragraph",
      text: "Theo đó, Synarchy hướng đến những nguyên tắc:",
    },
    {
      kind: "list",
      items: [
        "**Transparency – Minh bạch:** Thông tin và quá trình ra quyết định được chia sẻ rõ ràng.",
        "**Autonomy – Tự chủ:** Cá nhân có quyền chủ động trong phạm vi năng lực và trách nhiệm.",
        "**Reciprocity – Tương hỗ:** Các chủ thể hỗ trợ, bổ trợ và tạo giá trị cho nhau.",
        "**Distributed Leadership – Lãnh đạo phân tán:** Khả năng dẫn dắt được hình thành dựa trên chuyên môn và năng lực phù hợp, không chỉ phụ thuộc vào chức danh.",
        "**Accountability – Trách nhiệm giải trình:** Quyền lực và quyền quyết định đi cùng trách nhiệm tương xứng.",
        "**Human Dignity – Phẩm giá con người:** Mỗi cá nhân được tôn trọng trong quá trình tham gia và đóng góp.",
      ],
    },
    {
      kind: "paragraph",
      text: "Synarchy không có nghĩa là xóa bỏ mọi vai trò lãnh đạo hay cấu trúc tổ chức. Đó là cách đặt lại vấn đề về quyền lực, sự tham gia và cơ chế phối hợp, để năng lực và trách nhiệm có thể được kết nối một cách hợp lý hơn.",
    },
    {
      kind: "paragraph",
      text: "**Nguyên lý tư tưởng cốt lõi:**",
    },
    {
      kind: "paragraph",
      text: "*Synarchy begins with Genius.*",
    },
    {
      kind: "paragraph",
      text: "Sự đồng kiến tạo bắt đầu từ việc mỗi cá nhân nhận diện, phát triển và biểu đạt những năng lực độc bản của mình. Nhưng Genius chỉ có thể tạo ra giá trị rộng lớn hơn khi những năng lực ấy tìm được môi trường kết nối, cộng tác và phát huy.",
    },
    {
      kind: "heading",
      level: 2,
      text: "II. DEVELOPMENTAL PHILOSOPHY",
    },
    {
      kind: "heading",
      level: 3,
      text: "Triết lý phát triển: Human Development",
    },
    {
      kind: "paragraph",
      text: "Genius xác lập niềm tin về tiềm năng độc bản của mỗi cá nhân. Synarchy xác lập nguyên lý kết nối và đồng kiến tạo giữa những cá nhân khác biệt.",
    },
    {
      kind: "paragraph",
      text: "Tuy nhiên, tiềm năng không tự động trở thành năng lực, và sự khác biệt cũng không tự động tạo ra cộng hưởng.",
    },
    {
      kind: "paragraph",
      text: "Một người cần có khả năng hiểu bản thân, nhận diện cảm xúc, tư duy độc lập, điều hòa hành vi, quản trị cuộc sống và xây dựng những mối quan hệ lành mạnh để có thể phát triển năng lực của mình. Đồng thời, họ cần có khả năng giao tiếp, hợp tác, tự chủ và chịu trách nhiệm để tham gia vào những hệ thống rộng lớn hơn.",
    },
    {
      kind: "paragraph",
      text: "Vì vậy, **Human Development trở thành cầu nối giữa tiềm năng cá nhân và khả năng đồng kiến tạo ở cấp độ tập thể.**",
    },
    {
      kind: "paragraph",
      text: "Chúng tôi nhìn nhận phát triển con người không đơn thuần là quá trình tích lũy kiến thức, cải thiện kỹ năng hay đạt được những thành tựu được xã hội công nhận.",
    },
    {
      kind: "paragraph",
      text: "Đó là một quá trình phát triển đa chiều, trong đó cá nhân từng bước hiểu cách bản thân vận hành, nhận diện năng lực, mở rộng khả năng, xây dựng quyền chủ động và học cách tham gia vào các mối quan hệ cũng như hệ thống xã hội.",
    },
    {
      kind: "paragraph",
      text: "Triết lý phát triển con người của chúng tôi được xây dựng trên năm nguyên lý:",
    },
    {
      kind: "heading",
      level: 3,
      text: "1. Individual Uniqueness – Tính độc bản của cá nhân",
    },
    {
      kind: "paragraph",
      text: "Mỗi người có xuất phát điểm, trải nghiệm, đặc điểm, năng lực và tiềm năng khác nhau.",
    },
    {
      kind: "paragraph",
      text: "Sự khác biệt giữa các cá nhân không nên được xem là những sai lệch cần điều chỉnh theo một chuẩn mực duy nhất. Đó là một phần tự nhiên của sự đa dạng con người và có thể trở thành nguồn lực cho sáng tạo, học hỏi và phát triển.",
    },
    {
      kind: "paragraph",
      text: "Vì vậy, giáo dục cần tạo điều kiện để mỗi người hiểu được đặc điểm riêng, nhận diện năng lực và tìm ra phương thức phát triển phù hợp với bản thân.",
    },
    {
      kind: "heading",
      level: 3,
      text: "2. Holistic Development – Phát triển toàn diện",
    },
    {
      kind: "paragraph",
      text: "Con người là một chỉnh thể có nhiều phương diện tương tác với nhau.",
    },
    {
      kind: "paragraph",
      text: "Nhận thức, cảm xúc, thể chất, hành vi, quan hệ xã hội và khả năng thích ứng không phát triển hoàn toàn tách biệt. Một thay đổi trong nhận thức có thể ảnh hưởng đến cảm xúc và hành vi; một môi trường quan hệ có thể tác động đến trạng thái tinh thần và khả năng học tập.",
    },
    {
      kind: "paragraph",
      text: "Do đó, giáo dục cần tiếp cận con người một cách toàn diện thay vì chỉ tập trung vào một nhóm kiến thức hoặc kỹ năng riêng lẻ.",
    },
    {
      kind: "heading",
      level: 3,
      text: "3. Personal Agency – Năng lực chủ động của cá nhân",
    },
    {
      kind: "paragraph",
      text: "Phát triển không chỉ là tiếp nhận những gì môi trường cung cấp. Con người cần từng bước hình thành khả năng hiểu tình huống, đánh giá lựa chọn, đưa ra quyết định, chịu trách nhiệm và chủ động định hướng cuộc sống.",
    },
    {
      kind: "paragraph",
      text: "Personal Agency không có nghĩa là một cá nhân phải tự mình kiểm soát mọi yếu tố trong cuộc đời. Đó là khả năng tham gia một cách chủ động vào những quyết định và hành động nằm trong phạm vi ảnh hưởng của mình, đồng thời nhận thức được những giới hạn và điều kiện khách quan.",
    },
    {
      kind: "paragraph",
      text: "Chúng tôi tin rằng giáo dục cần giúp con người không chỉ biết phải làm gì, mà còn hiểu tại sao mình lựa chọn và có khả năng tự định hướng trong những hoàn cảnh khác nhau.",
    },
    {
      kind: "heading",
      level: 3,
      text: "4. Developmental Conditions – Điều kiện phát triển",
    },
    {
      kind: "paragraph",
      text: "Tiềm năng không tự động chuyển hóa thành năng lực.",
    },
    {
      kind: "paragraph",
      text: "Quá trình phát triển cần có tri thức, cơ hội học tập, môi trường an toàn, nguồn lực, sự hỗ trợ và những trải nghiệm thực tiễn phù hợp.",
    },
    {
      kind: "paragraph",
      text: "Một người có thể sở hữu năng lực nhưng không có điều kiện để biểu đạt. Một người có động lực nhưng thiếu nguồn lực để tiếp tục học tập. Một cá nhân có chuyên môn nhưng không tìm được môi trường phù hợp để cộng tác và tạo ra giá trị.",
    },
    {
      kind: "paragraph",
      text: "Vì vậy, trách nhiệm phát triển không thể chỉ đặt lên vai cá nhân mà còn liên quan đến chất lượng của môi trường và hệ sinh thái xung quanh họ.",
    },
    {
      kind: "paragraph",
      text: "Giáo dục không chỉ cần trang bị năng lực cho con người, mà còn cần nhận thức được những điều kiện giúp năng lực ấy có thể được phát huy trong thực tế.",
    },
    {
      kind: "heading",
      level: 3,
      text: "5. Lifelong Development – Phát triển suốt đời",
    },
    {
      kind: "paragraph",
      text: "Phát triển con người không phải một đích đến cố định.",
    },
    {
      kind: "paragraph",
      text: "Năng lực, nhận thức, giá trị và mục tiêu của mỗi người có thể tiếp tục thay đổi thông qua học tập, trải nghiệm, những mối quan hệ và sự tương tác với môi trường.",
    },
    {
      kind: "paragraph",
      text: "Vì vậy, phát triển không kết thúc khi một người hoàn thành chương trình học, đạt được một vị trí nghề nghiệp hay đáp ứng một tiêu chuẩn thành công nhất định.",
    },
    {
      kind: "paragraph",
      text: "Đó là quá trình học hỏi, trải nghiệm, điều chỉnh và tái kiến tạo liên tục trong suốt cuộc đời.",
    },
    {
      kind: "heading",
      level: 2,
      text: "III. THE RELATIONSHIP",
    },
    {
      kind: "heading",
      level: 3,
      text: "Mối quan hệ giữa hai tầng triết lý",
    },
    {
      kind: "paragraph",
      text: "Hai tầng triết lý không tồn tại độc lập mà tạo thành một hệ thống có mối quan hệ kế thừa và bổ trợ lẫn nhau.",
    },
    {
      kind: "paragraph",
      text: "**Ở tầng tư tưởng:**",
    },
    {
      kind: "list",
      items: [
        "**Genius** xác lập niềm tin rằng mỗi cá nhân sở hữu những tiềm năng, năng lực và phương thức đóng góp độc bản.",
        "**Synarchy** xác lập nguyên lý rằng những năng lực khác biệt có thể kết nối, bổ trợ và cùng kiến tạo giá trị trong một hệ thống có tính tự chủ, tương hỗ và trách nhiệm.",
      ],
    },
    {
      kind: "paragraph",
      text: "**Ở tầng phát triển:**",
    },
    {
      kind: "list",
      items: [
        "**Human Development** xác lập cách con người nhận diện, phát triển và biểu đạt tiềm năng thông qua quá trình học tập, trải nghiệm và trưởng thành.",
        "**Life Skills Education** cung cấp nền tảng năng lực thiết yếu để cá nhân hiểu bản thân, điều hướng cuộc sống, xây dựng quan hệ và tham gia hiệu quả vào đời sống xã hội.",
      ],
    },
    {
      kind: "paragraph",
      text: "Từ đó, mối quan hệ giữa các khái niệm có thể được hiểu như sau:",
    },
    {
      kind: "paragraph",
      text: "**Genius → Human Development → Synarchy**",
    },
    {
      kind: "paragraph",
      text: "Genius đặt ra câu hỏi về những tiềm năng độc bản của mỗi cá nhân.",
    },
    {
      kind: "paragraph",
      text: "Human Development tập trung vào quá trình giúp cá nhân nhận diện và phát triển những tiềm năng ấy thành năng lực có thể vận dụng trong cuộc sống.",
    },
    {
      kind: "paragraph",
      text: "Synarchy mở rộng quá trình phát triển từ cấp độ cá nhân sang cấp độ tập thể, nơi những năng lực khác biệt có thể kết nối và cùng tạo ra giá trị.",
    },
    {
      kind: "paragraph",
      text: "Đây không phải một chuỗi phát triển tuyến tính hay một công thức cố định. Ba khái niệm tương tác và bổ trợ lẫn nhau: môi trường cộng tác có thể tiếp tục mở rộng năng lực cá nhân, trong khi sự phát triển của mỗi cá nhân cũng làm phong phú thêm trí tuệ và khả năng của hệ thống.",
    },
    {
      kind: "heading",
      level: 3,
      text: "Từ triết lý đến định hướng giáo dục",
    },
    {
      kind: "paragraph",
      text: "Life Skills & Human Development Education được hình thành như nền tảng giáo dục để từng bước hiện thực hóa quan điểm phát triển con người này.",
    },
    {
      kind: "paragraph",
      text: "Chúng tôi không xem giáo dục kỹ năng sống là việc truyền đạt những công thức ứng xử hay các kỹ năng rời rạc để cá nhân thích nghi với những khuôn mẫu có sẵn.",
    },
    {
      kind: "paragraph",
      text: "Giáo dục cần giúp con người hiểu cách bản thân vận hành, phát triển năng lực nhận thức và cảm xúc, tư duy độc lập, điều hòa hành vi, quản trị cuộc sống, xây dựng các mối quan hệ lành mạnh và chủ động tham gia vào xã hội.",
    },
    {
      kind: "paragraph",
      text: "Đây là những năng lực nền tảng giúp cá nhân có khả năng học hỏi, lựa chọn, thích ứng và phát triển trong những bối cảnh khác nhau.",
    },
    {
      kind: "paragraph",
      text: "Ở cấp độ cá nhân, giáo dục hướng đến việc phát triển năng lực tự nhận thức, tự chủ và tự định hướng.",
    },
    {
      kind: "paragraph",
      text: "Ở cấp độ quan hệ, giáo dục hướng đến khả năng kết nối, giao tiếp, hợp tác và tôn trọng sự khác biệt.",
    },
    {
      kind: "paragraph",
      text: "Ở cấp độ xã hội, giáo dục hướng đến khả năng tham gia, đóng góp và cùng kiến tạo những môi trường phát triển tích cực hơn.",
    },
    {
      kind: "paragraph",
      text: "Chúng tôi nhìn nhận Life Skills & Human Development Education là một nền tảng có thể tiếp tục mở rộng thông qua nghiên cứu về Genius Development, thiết kế môi trường học tập và kiến tạo những hệ sinh thái cộng tác theo định hướng Synarchy.",
    },
    {
      kind: "heading",
      level: 2,
      text: "OUR FOUNDATIONAL BELIEF",
    },
    {
      kind: "heading",
      level: 3,
      text: "Niềm tin nền tảng",
    },
    {
      kind: "paragraph",
      text: "Chúng tôi không hướng đến việc tạo ra những con người giống nhau, cũng không xem phát triển là quá trình đưa tất cả mọi người đến cùng một tiêu chuẩn thành công.",
    },
    {
      kind: "paragraph",
      text: "Chúng tôi tin rằng mỗi người cần có cơ hội nhận diện tiềm năng, phát triển năng lực và tìm ra phương thức đóng góp phù hợp với bản chất của mình.",
    },
    {
      kind: "paragraph",
      text: "Đồng thời, sự phát triển của con người không nên chỉ là hành trình đơn độc. Mỗi cá nhân cần có những điều kiện, nguồn lực và mối quan hệ phù hợp để phát triển; mỗi hệ thống cũng cần có khả năng nhận diện, kết nối và phát huy những năng lực khác biệt đang tồn tại bên trong nó.",
    },
    {
      kind: "paragraph",
      text: "**Chúng tôi mong muốn góp phần kiến tạo một thế giới nơi con người không phải đánh đổi bản sắc để được chấp nhận, không bị giới hạn bởi một khuôn mẫu phát triển duy nhất và không phải tự mình vượt qua mọi rào cản để chứng minh giá trị.**",
    },
    {
      kind: "paragraph",
      text: "**Một thế giới nơi mỗi người có thể phát triển năng lực độc bản của mình, tìm thấy những người có khả năng bổ trợ và cùng tạo nên một tổng thể giàu năng lực, trí tuệ và giá trị hơn.**",
    },
  ],
  en: [
    {
      kind: "heading",
      level: 1,
      text: "TWO FOUNDATIONAL PHILOSOPHIES",
    },
    {
      kind: "heading",
      level: 2,
      text: "Two layers of foundational philosophy",
    },
    {
      kind: "paragraph",
      text: "*Life Skills & Human Development Education*",
    },
    {
      kind: "heading",
      level: 3,
      text: "From recognizing individual potential to creating an ecosystem for human development",
    },
    {
      kind: "paragraph",
      text: "One question has accompanied us throughout our journey of learning, work and observing social life: **Why does everyone possess their own potential, yet not everyone has the opportunity to recognize, develop and express it?**",
    },
    {
      kind: "paragraph",
      text: "As we grew, we realized that a person's development is not determined solely by individual effort or ability. Starting points, economic circumstances, educational environments, relationships, social resources and access to opportunities can all profoundly affect their path.",
    },
    {
      kind: "paragraph",
      text: "Through experiences in different working environments and encounters with individuals, businesses, founders and organizational models, we gradually recognized a paradox: society continually seeks talent, yet does not always create suitable conditions for different capabilities to be recognized and realized.",
    },
    {
      kind: "paragraph",
      text: "Some people have capabilities but lack opportunities. Some ideas cannot develop because resources are missing. Some individuals spend most of their energy adapting to existing templates rather than developing in ways suited to their own capability structure. And some groups contain many capable individuals but cannot realize their collective intelligence because organization, delegation and collaboration remain constrained.",
    },
    {
      kind: "paragraph",
      text: "These observations led us to two closely connected questions:",
    },
    {
      kind: "list",
      items: [
        "How can each person recognize, develop and express their unique capabilities?",
        "How can we build systems in which different capabilities connect, complement one another and co-create value?",
      ],
    },
    {
      kind: "paragraph",
      text: "From these questions, our ideological foundation took shape around two central concepts: **Genius and Synarchy**.",
    },
    {
      kind: "paragraph",
      text: "These are not simply ideas about individuals or organizations. They express how we understand human potential, differences and the role of ecosystems in development.",
    },
    {
      kind: "paragraph",
      text: "On this foundation, we formed our Human Development Philosophy as a direction for translating ideas into educational practice.",
    },
    {
      kind: "heading",
      level: 2,
      text: "I. IDEOLOGICAL PHILOSOPHY",
    },
    {
      kind: "heading",
      level: 3,
      text: "Ideological philosophy: Genius & Synarchy",
    },
    {
      kind: "paragraph",
      text: "Our ideological foundation is formed around two central concepts: **Genius and Synarchy**.",
    },
    {
      kind: "heading",
      level: 3,
      text: "1. Genius – Unique potential and capabilities",
    },
    {
      kind: "paragraph",
      text: "Genius does not refer only to exceptional talent or superior intelligence. In this philosophy, Genius represents each individual's unique combination of capabilities, qualities, ways of thinking, modes of perception and creative possibilities.",
    },
    {
      kind: "paragraph",
      text: "Everyone has a distinct structure of capabilities and potential, shaped through the interaction of personal characteristics, experiences, knowledge and their environment. These differences are not something to erase in order to fit everyone into one template; they are resources to recognize, develop and express.",
    },
    {
      kind: "paragraph",
      text: "We believe human development should not aim at a single standard of capability or success. When a system recognizes only certain forms of intelligence, thinking or contribution, other potentials may be overlooked or denied opportunities to develop.",
    },
    {
      kind: "paragraph",
      text: "Discovering Genius is therefore not about becoming a more outstanding version of someone else. It is a process of understanding your own unique capability structure, qualities, ways of thinking and ways of creating value.",
    },
    {
      kind: "paragraph",
      text: "We believe each individual needs opportunities to:",
    },
    {
      kind: "list",
      items: [
        "Recognize their own prominent capabilities and qualities.",
        "Understand how they think, learn, feel and solve problems.",
        "Explore fields and environments suited to their development.",
        "Expand their capabilities through knowledge, experience and practice.",
        "Find meaningful ways to contribute to themselves and society.",
      ],
    },
    {
      kind: "paragraph",
      text: "Genius is not a fixed title someone achieves. It is potential that can continue to be discovered, developed and expressed under suitable conditions.",
    },
    {
      kind: "heading",
      level: 3,
      text: "2. Synarchy – The principle of co-creation",
    },
    {
      kind: "paragraph",
      text: "Synarchy expresses an understanding of organization and collaboration grounded in independence, difference and the complementary capabilities of individuals.",
    },
    {
      kind: "paragraph",
      text: "While Genius focuses on each person's unique capabilities, Synarchy extends the perspective to how those capabilities connect and operate within a system.",
    },
    {
      kind: "paragraph",
      text: "A collective does not have to be built by making everyone think, act or develop alike. A system can become richer in intelligence when individuals with different capabilities, expertise and perspectives can connect, support one another and co-create value.",
    },
    {
      kind: "paragraph",
      text: "However, collaboration is not simply gathering individuals together. A co-creative system needs appropriate organizational conditions in which participants can take part, exercise autonomy, contribute and accept responsibility proportionate to their roles.",
    },
    {
      kind: "paragraph",
      text: "Synarchy therefore embraces these principles:",
    },
    {
      kind: "list",
      items: [
        "**Transparency:** Information and decision-making processes are shared clearly.",
        "**Autonomy:** Individuals can act independently within the scope of their capabilities and responsibilities.",
        "**Reciprocity:** Participants support and complement one another, creating mutual value.",
        "**Distributed Leadership:** Leadership emerges from relevant expertise and capabilities, not only from formal titles.",
        "**Accountability:** Power and decision-making authority come with proportionate responsibility.",
        "**Human Dignity:** Each individual is respected throughout participation and contribution.",
      ],
    },
    {
      kind: "paragraph",
      text: "Synarchy does not mean abolishing all leadership roles or organizational structures. It reframes power, participation and coordination so that capabilities and responsibilities can connect more appropriately.",
    },
    {
      kind: "paragraph",
      text: "**Core ideological principle:**",
    },
    {
      kind: "paragraph",
      text: "*Synarchy begins with Genius.*",
    },
    {
      kind: "paragraph",
      text: "Co-creation begins when each individual recognizes, develops and expresses their unique capabilities. Yet Genius can create broader value only when these capabilities find an environment for connection, collaboration and realization.",
    },
    {
      kind: "heading",
      level: 2,
      text: "II. DEVELOPMENTAL PHILOSOPHY",
    },
    {
      kind: "heading",
      level: 3,
      text: "Developmental philosophy: Human Development",
    },
    {
      kind: "paragraph",
      text: "Genius establishes a belief in each individual's unique potential. Synarchy establishes a principle of connection and co-creation between different individuals.",
    },
    {
      kind: "paragraph",
      text: "However, potential does not automatically become capability, and difference does not automatically generate resonance.",
    },
    {
      kind: "paragraph",
      text: "A person needs to understand themselves, recognize emotions, think independently, regulate behavior, manage life and build healthy relationships in order to develop their capabilities. They also need to communicate, collaborate, exercise autonomy and take responsibility to participate in wider systems.",
    },
    {
      kind: "paragraph",
      text: "Therefore, **Human Development becomes the bridge between individual potential and the capacity for collective co-creation.**",
    },
    {
      kind: "paragraph",
      text: "We do not see human development merely as accumulating knowledge, improving skills or achieving socially recognized accomplishments.",
    },
    {
      kind: "paragraph",
      text: "It is a multidimensional process in which individuals gradually understand how they function, recognize capabilities, expand possibilities, build agency and learn to participate in relationships and social systems.",
    },
    {
      kind: "paragraph",
      text: "Our human development philosophy is based on five principles:",
    },
    {
      kind: "heading",
      level: 3,
      text: "1. Individual Uniqueness",
    },
    {
      kind: "paragraph",
      text: "Everyone has different starting points, experiences, characteristics, capabilities and potential.",
    },
    {
      kind: "paragraph",
      text: "Differences between individuals should not be seen as deviations to correct against a single standard. They are a natural part of human diversity and can become resources for creativity, learning and development.",
    },
    {
      kind: "paragraph",
      text: "Education should therefore create conditions for each person to understand their own characteristics, recognize capabilities and find a suitable path of development.",
    },
    {
      kind: "heading",
      level: 3,
      text: "2. Holistic Development",
    },
    {
      kind: "paragraph",
      text: "A human being is a whole with many interacting dimensions.",
    },
    {
      kind: "paragraph",
      text: "Cognition, emotion, physical wellbeing, behavior, social relationships and adaptability do not develop entirely separately. A change in cognition can influence emotion and behavior; a relational environment can affect mental state and the capacity to learn.",
    },
    {
      kind: "paragraph",
      text: "Education therefore needs to approach people holistically rather than focus only on an isolated group of knowledge or skills.",
    },
    {
      kind: "heading",
      level: 3,
      text: "3. Personal Agency",
    },
    {
      kind: "paragraph",
      text: "Development is not simply receiving what the environment provides. People need to gradually develop the ability to understand situations, evaluate options, make decisions, take responsibility and actively direct their lives.",
    },
    {
      kind: "paragraph",
      text: "Personal Agency does not mean an individual must control every aspect of their life alone. It is the ability to participate actively in decisions and actions within their sphere of influence, while recognizing limitations and external conditions.",
    },
    {
      kind: "paragraph",
      text: "We believe education should help people not only know what to do, but understand why they choose and be able to direct themselves in different circumstances.",
    },
    {
      kind: "heading",
      level: 3,
      text: "4. Developmental Conditions",
    },
    {
      kind: "paragraph",
      text: "Potential does not automatically transform into capability.",
    },
    {
      kind: "paragraph",
      text: "Development requires knowledge, learning opportunities, safe environments, resources, support and appropriate practical experiences.",
    },
    {
      kind: "paragraph",
      text: "Someone may have capabilities but lack conditions to express them. Someone may have motivation but lack resources to continue learning. An individual may have expertise but not find a suitable environment for collaboration and value creation.",
    },
    {
      kind: "paragraph",
      text: "Responsibility for development therefore cannot rest solely on individuals; it also concerns the quality of the surrounding environment and ecosystem.",
    },
    {
      kind: "paragraph",
      text: "Education must not only equip people with capabilities but also recognize the conditions that allow those capabilities to be realized in practice.",
    },
    {
      kind: "heading",
      level: 3,
      text: "5. Lifelong Development",
    },
    {
      kind: "paragraph",
      text: "Human development is not a fixed destination.",
    },
    {
      kind: "paragraph",
      text: "Each person's capabilities, understanding, values and goals can continue to change through learning, experience, relationships and interaction with their environment.",
    },
    {
      kind: "paragraph",
      text: "Development therefore does not end when someone completes a program, reaches a professional position or meets a particular standard of success.",
    },
    {
      kind: "paragraph",
      text: "It is a lifelong process of learning, experiencing, adjusting and continually re-creating.",
    },
    {
      kind: "heading",
      level: 2,
      text: "III. THE RELATIONSHIP",
    },
    {
      kind: "heading",
      level: 3,
      text: "The relationship between the two philosophical layers",
    },
    {
      kind: "paragraph",
      text: "The two layers do not exist independently. They form a system of continuity and mutual support.",
    },
    {
      kind: "paragraph",
      text: "**At the ideological layer:**",
    },
    {
      kind: "list",
      items: [
        "**Genius** establishes the belief that each individual possesses unique potential, capabilities and ways of contributing.",
        "**Synarchy** establishes the principle that different capabilities can connect, complement one another and co-create value in a system of autonomy, reciprocity and responsibility.",
      ],
    },
    {
      kind: "paragraph",
      text: "**At the developmental layer:**",
    },
    {
      kind: "list",
      items: [
        "**Human Development** establishes how people recognize, develop and express potential through learning, experience and maturation.",
        "**Life Skills Education** provides essential capabilities for understanding oneself, navigating life, building relationships and participating effectively in society.",
      ],
    },
    {
      kind: "paragraph",
      text: "The relationship between these concepts can therefore be understood as:",
    },
    {
      kind: "paragraph",
      text: "**Genius → Human Development → Synarchy**",
    },
    {
      kind: "paragraph",
      text: "Genius raises the question of each individual's unique potential.",
    },
    {
      kind: "paragraph",
      text: "Human Development focuses on helping individuals recognize and develop that potential into capabilities they can apply in life.",
    },
    {
      kind: "paragraph",
      text: "Synarchy extends development from the individual to the collective, where different capabilities connect and create value together.",
    },
    {
      kind: "paragraph",
      text: "This is not a linear developmental sequence or a fixed formula. The three concepts interact and support one another: collaborative environments can further expand individual capabilities, while each individual's development enriches the system's intelligence and possibilities.",
    },
    {
      kind: "heading",
      level: 3,
      text: "From philosophy to educational direction",
    },
    {
      kind: "paragraph",
      text: "Life Skills & Human Development Education was formed as an educational foundation for gradually putting this understanding of human development into practice.",
    },
    {
      kind: "paragraph",
      text: "We do not regard life skills education as transmitting behavioral formulas or disconnected skills to help individuals adapt to existing templates.",
    },
    {
      kind: "paragraph",
      text: "Education needs to help people understand how they function, develop cognitive and emotional capabilities, think independently, regulate behavior, manage life, build healthy relationships and actively participate in society.",
    },
    {
      kind: "paragraph",
      text: "These are foundational capabilities that enable individuals to learn, choose, adapt and develop across different contexts.",
    },
    {
      kind: "paragraph",
      text: "At the individual level, education aims to develop self-awareness, autonomy and self-direction.",
    },
    {
      kind: "paragraph",
      text: "At the relational level, education aims to support connection, communication, collaboration and respect for differences.",
    },
    {
      kind: "paragraph",
      text: "At the social level, education aims to support participation, contribution and the co-creation of more positive developmental environments.",
    },
    {
      kind: "paragraph",
      text: "We see Life Skills & Human Development Education as a foundation that can continue to expand through research into Genius Development, the design of learning environments and the creation of collaborative ecosystems guided by Synarchy.",
    },
    {
      kind: "heading",
      level: 2,
      text: "OUR FOUNDATIONAL BELIEF",
    },
    {
      kind: "heading",
      level: 3,
      text: "Our foundational belief",
    },
    {
      kind: "paragraph",
      text: "We do not aim to create identical people, nor see development as bringing everyone to the same standard of success.",
    },
    {
      kind: "paragraph",
      text: "We believe each person needs opportunities to recognize potential, develop capabilities and find ways of contributing that fit their own nature.",
    },
    {
      kind: "paragraph",
      text: "Human development should not be a solitary journey. Each individual needs suitable conditions, resources and relationships to develop; each system also needs the ability to recognize, connect and realize the different capabilities within it.",
    },
    {
      kind: "paragraph",
      text: "**We hope to help create a world where people do not have to trade their identity for acceptance, are not limited by a single developmental template and do not have to overcome every barrier alone to prove their worth.**",
    },
    {
      kind: "paragraph",
      text: "**A world where everyone can develop their unique capabilities, find people who complement them and together create a whole richer in capability, intelligence and value.**",
    },
  ],
};

export const developmentalPrinciples = [
  ["Tính độc bản của cá nhân", "Individual Uniqueness"],
  ["Phát triển toàn diện", "Holistic Development"],
  ["Năng lực chủ động của cá nhân", "Personal Agency"],
  ["Điều kiện phát triển", "Developmental Conditions"],
  ["Phát triển suốt đời", "Lifelong Development"],
] as const;
