export type Language = "vi" | "en";
export const brand = "Life Skills & Human Development Education";
type DisclaimerCopy = {
  title: string;
  subtitle: string;
  introduction: string;
  sections: { title: string; paragraphs: string[]; items: { title: string; body: string }[] }[];
  updated: string;
  contactBefore: string;
  contactLabel: string;
  contactAfter: string;
  supportTitle: string;
  supportIntroduction: string;
  supportClosing: string;
};
export const disclaimerContent: Record<Language, DisclaimerCopy> = {
  vi: {
    title: "GIỚI HẠN DỊCH VỤ GIÁO DỤC",
    subtitle: "Minh bạch về vai trò của chúng tôi để bảo vệ an toàn và quyền lợi của bạn.",
    introduction:
      "Tại Life Skills & Human Development Education, chúng tôi cam kết đồng hành cùng bạn trên hành trình thấu hiểu bản thân và phát triển năng lực sống. Để sự hợp tác này diễn ra hiệu quả và an toàn nhất, chúng tôi xin làm rõ phạm vi hỗ trợ của các chương trình giáo dục tại đây:",
    sections: [
      {
        title: "1. Chúng tôi LÀ AI và cung cấp điều gì?",
        paragraphs: [],
        items: [
          {
            title: "Định hướng giáo dục & khai phóng năng lực",
            body: "Các khóa học, hội thảo và tài liệu của chúng tôi tập trung vào việc cung cấp kiến thức, công cụ tư duy và kỹ năng thực hành giúp bạn tự nhận thức, quản lý cảm xúc, giao tiếp hiệu quả và làm chủ cuộc sống.",
          },
          {
            title: "Không gian học tập chủ động",
            body: "Chúng tôi đóng vai trò là người gợi mở, cung cấp khung phương pháp và đồng hành. Kết quả của quá trình phát triển phụ thuộc vào sự trải nghiệm, chiêm nghiệm và thực hành của chính bạn.",
          },
        ],
      },
      {
        title: "2. Những gì KHÔNG thuộc phạm vi dịch vụ của chúng tôi",
        paragraphs: [
          "Để đảm bảo tính chuẩn xác về chuyên môn, các hoạt động tại Life Skills & Human Development Education không phải là và không thay thế cho:",
        ],
        items: [
          {
            title: "Trị liệu tâm lý lâm sàng hoặc chăm sóc y tế",
            body: "Chúng tôi không thực hiện chẩn đoán, điều trị các rối loạn tâm thần, trầm cảm, lo âu mức độ nặng hay các vấn đề sức khỏe thể chất.",
          },
          {
            title: "Tư vấn pháp lý hoặc tài chính chuyên sâu",
            body: "Các nội dung chia sẻ về ra quyết định hay quản trị cuộc sống mang tính định hướng tư duy, không thay thế lời khuyên từ luật sư, chuyên gia tài chính hoặc các cơ quan chức năng.",
          },
          {
            title: 'Giải pháp "chữa lành tức thì" hay cam kết kết quả rập khuôn',
            body: 'Chúng tôi không đưa ra lời khuyên áp đặt ("bạn phải làm gì") và không cam kết những thay đổi thần tốc thiếu cơ sở thực tế.',
          },
        ],
      },
      {
        title: "3. Khi nào bạn nên tìm kiếm sự hỗ trợ chuyên biệt khác?",
        paragraphs: [
          "Nếu bạn đang trải qua những khủng hoảng tâm lý nghiêm trọng, có sang chấn tâm lý sâu sắc, hoặc có ý định tự làm hại bản thân, các khóa học kỹ năng sống sẽ không đủ để đáp ứng nhu cầu của bạn lúc này.",
          "Chúng tôi khuyến khích bạn liên hệ trực tiếp với bác sĩ chuyên khoa tâm thần, nhà trị liệu tâm lý lâm sàng hoặc các đường dây nóng hỗ trợ sức khỏe tâm thần tại địa phương để nhận được sự can thiệp y tế kịp thời và phù hợp nhất.",
        ],
        items: [],
      },
      {
        title: "4. Trách nhiệm và sự tự chủ của người học",
        paragraphs: [
          'Đúng với triết lý "Tự chủ thay vì chỉ tuân theo", bạn hoàn toàn chịu trách nhiệm đối với sức khỏe tinh thần, các quyết định cá nhân và hành động của mình trước, trong và sau khi tham gia các chương trình học của chúng tôi.',
        ],
        items: [],
      },
    ],
    updated: "Cập nhật lần cuối: Tháng 12/2026",
    contactBefore:
      "Nếu bạn có bất kỳ thắc mắc nào về mức độ phù hợp của khóa học với tình trạng hiện tại của bản thân, vui lòng liên hệ với đội ngũ của chúng tôi qua trang",
    contactLabel: "Liên hệ",
    contactAfter: "để được trao đổi trước khi đăng ký.",
    supportTitle: "Nguồn hỗ trợ tâm lý & y tế khẩn cấp tại Việt Nam",
    supportIntroduction:
      "Nếu bạn hoặc người thân đang rơi vào khủng hoảng tinh thần nghiêm trọng hoặc cần sự can thiệp y tế kịp thời, xin đừng ngần ngại liên hệ các đơn vị chuyên môn uy tín dưới đây:",
    supportClosing:
      "Bạn không đơn độc. Luôn có những chuyên gia sẵn sàng lắng nghe và đồng hành cùng bạn.",
  },
  en: {
    title: "EDUCATIONAL SERVICE BOUNDARIES",
    subtitle: "Transparency about our role to protect your safety and rights.",
    introduction:
      "At Life Skills & Human Development Education, we are committed to accompanying you on your journey of self-understanding and developing life capabilities. To make this collaboration as effective and safe as possible, we clarify the scope of support provided by our educational programs:",
    sections: [
      {
        title: "1. WHO are we, and what do we provide?",
        paragraphs: [],
        items: [
          {
            title: "Educational guidance & unlocking capabilities",
            body: "Our courses, workshops and materials focus on knowledge, thinking tools and practical skills to help you develop self-awareness, manage emotions, communicate effectively and take charge of your life.",
          },
          {
            title: "An active learning environment",
            body: "Our role is to prompt exploration, provide a methodological framework and accompany you. Development outcomes depend on your own experiences, reflection and practice.",
          },
        ],
      },
      {
        title: "2. What is NOT within the scope of our services",
        paragraphs: [
          "To maintain professional clarity, activities at Life Skills & Human Development Education are not, and do not replace:",
        ],
        items: [
          {
            title: "Clinical psychological therapy or medical care",
            body: "We do not diagnose or treat mental disorders, depression, severe anxiety or physical health conditions.",
          },
          {
            title: "Specialist legal or financial advice",
            body: "Content about decision-making or life management offers thinking guidance and does not replace advice from lawyers, financial professionals or relevant authorities.",
          },
          {
            title: '"Instant healing" solutions or guarantees of uniform outcomes',
            body: 'We do not give prescriptive advice ("what you must do") or promise rapid changes without a realistic basis.',
          },
        ],
      },
      {
        title: "3. When should you seek other specialist support?",
        paragraphs: [
          "If you are experiencing a serious psychological crisis, deep psychological trauma or thoughts of harming yourself, life skills courses will not be sufficient to meet your needs at this time.",
          "We encourage you to contact a psychiatrist, a clinical psychological therapist or local mental health support hotlines directly to receive timely and appropriate medical intervention.",
        ],
        items: [],
      },
      {
        title: "4. Learner responsibility and autonomy",
        paragraphs: [
          'In line with the philosophy of "Autonomy before Conformity", you are fully responsible for your mental health, personal decisions and actions before, during and after participating in our learning programs.',
        ],
        items: [],
      },
    ],
    updated: "Last updated: December 2026",
    contactBefore:
      "If you have any questions about whether a course is suitable for your current circumstances, please reach our team through the",
    contactLabel: "Contact",
    contactAfter: "page to discuss your situation before enrolling.",
    supportTitle: "Psychological support & emergency medical resources in Vietnam",
    supportIntroduction:
      "If you or a loved one is experiencing a serious mental health crisis or needs timely medical intervention, please do not hesitate to contact the specialist services below:",
    supportClosing: "You are not alone. There are professionals ready to listen and support you.",
  },
};
export const supportContacts = [
  {
    vi: "Đường dây nóng Ngày Mai (Hỗ trợ người trầm cảm, khủng hoảng tâm lý)",
    en: "Ngày Mai Hotline (Support for depression and psychological crises)",
    display: "096 306 1414",
    phone: "0963061414",
  },
  {
    vi: "Tổng đài Quốc gia Bảo vệ Trẻ em (Tư vấn tâm lý miễn phí 24/7)",
    en: "National Child Protection Hotline (Free psychological counseling, 24/7)",
    display: "111",
    phone: "111",
  },
  {
    vi: "Đường dây nóng Sức khỏe Tâm thần (Bệnh viện Bạch Mai)",
    en: "Mental Health Hotline (Bạch Mai Hospital)",
    display: "098 208 1185",
    phone: "0982081185",
  },
  {
    vi: "Cấp cứu Y tế khẩn cấp toàn quốc",
    en: "Nationwide emergency medical service",
    display: "115",
    phone: "115",
  },
] as const;
export const gaps = {
  vi: {
    title: "NHỮNG KHOẢNG TRỐNG HIỆN TẠI",
    items: [
      {
        title: "Kiến thức rời rạc",
        body: "Giáo dục truyền thống thường tiếp cận kỹ năng như những công cụ tách biệt thay vì một tổng thể thống nhất. Khi thiếu đi một khung tư duy liên kết, kiến thức dễ bị phân mảnh và khó áp dụng vào thực tế phức tạp.",
        shiftTitle: "Tư duy hệ thống kết nối",
        shiftBody: "Chúng tôi đan các công cụ riêng lẻ thành một mô hình tư duy mạch lạc — biến những dữ kiện rời rạc thành khung năng lực linh hoạt, áp dụng được trong mọi thử thách thực tế.",
        shift: "Công cụ rời rạc → Làm chủ thống nhất",
      },
      {
        title: "Khoảng cách năng lực",
        body: "Sở hữu nhiều kỹ năng không đồng nghĩa với việc có năng lực thực thụ. Trước những biến cố hay áp lực, nhiều người thiếu đi nội lực vững vàng và sự linh hoạt để chuyển hóa kiến thức thành hành động hiệu quả.",
        shiftTitle: "Hành động vững vàng trước áp lực",
        shiftBody: "Năng lực thật nối liền biết và làm. Qua luyện tập có chủ đích trong tình huống thực, kỹ năng hòa cùng sự điềm tĩnh, linh hoạt và phán đoán sáng suốt.",
        shift: "Lý thuyết thụ động → Hành động quyết đoán",
      },
      {
        title: "Sự cô lập bản thân",
        body: "Việc chỉ chạy theo các thành tựu bên ngoài dễ khiến con người mất kết nối với giá trị cốt lõi của chính mình và cộng đồng. Sự phát triển bền vững đòi hỏi sự hòa hợp giữa thấu hiểu nội tâm và kết nối xã hội.",
        shiftTitle: "Phát triển có gốc rễ & kết nối",
        shiftBody: "Tác động bền lâu bắt đầu từ bên trong. Khi sự sáng tỏ cá nhân hòa cùng mục đích chung, mỗi bước tiến vừa củng cố hiểu biết bản thân vừa nuôi dưỡng cộng đồng.",
        shift: "Nỗ lực đơn độc → Kết nối đồng điệu",
      },
    ],
  },
  en: {
    title: "THE GAPS WE SEE",
    items: [
      {
        title: "Fragmented Knowledge",
        body: "Traditional learning often treats skills as isolated tools rather than parts of a whole. Without a unifying framework, knowledge remains scattered, making it hard to apply in complex, real-world situations.",
        shiftTitle: "Connected Systems Thinking",
        shiftBody: "We weave individual tools into a coherent mental model—turning isolated facts into adaptable frameworks you can transfer across complex, real-world challenges.",
        shift: "Scattered tools → Unified mastery",
      },
      {
        title: "The Capability Gap",
        body: "Having technical skills does not automatically translate into true capability. When facing uncertainty or pressure, many lack the inner resilience and adaptability needed to turn what they know into effective action.",
        shiftTitle: "Embodied Execution Under Pressure",
        shiftBody: "True capability bridges knowing and doing. Through deliberate practice in realistic scenarios, technical skill merges with composure, adaptability, and clear judgment.",
        shift: "Passive theory → Decisive action",
      },
      {
        title: "Isolation of Self",
        body: "Focusing purely on external achievement often disconnects us from our core values and others. Sustainable growth requires bridging inward self-awareness with meaningful outward connection.",
        shiftTitle: "Anchored & Relational Growth",
        shiftBody: "Lasting impact starts within. By aligning personal clarity with shared purpose, individual progress strengthens both self-awareness and meaningful community.",
        shift: "Solo striving → Aligned connection",
      },
    ],
  },
};
export const philosophies = [
  [
    "Hiểu trước khi thích nghi",
    "Understanding before Adapting",
    "Hiểu bản thân và hoàn cảnh trước khi thích nghi với kỳ vọng bên ngoài.",
    "Understand yourself and your context before adapting to external expectations.",
  ],
  [
    "Tự chủ thay vì chỉ tuân theo",
    "Autonomy before Conformity",
    "Nuôi dưỡng khả năng suy xét, lựa chọn và chịu trách nhiệm.",
    "Cultivate judgment, choice and responsibility.",
  ],
  [
    "Năng lực thay vì ghi nhớ",
    "Competence over Memorization",
    "Học để vận dụng trong những bối cảnh thực tế của cuộc sống.",
    "Learn to apply knowledge in real-life contexts.",
  ],
  [
    "Kết nối đi cùng ranh giới",
    "Connection with Boundaries",
    "Tôn trọng, đồng cảm, hợp tác và gìn giữ giới hạn cá nhân.",
    "Respect, empathy and cooperation with personal boundaries.",
  ],
  [
    "Phát triển trong suốt cuộc đời",
    "Development throughout Life",
    "Không ngừng học hỏi, phản tư và điều chỉnh.",
    "Keep learning, reflecting and adapting throughout life.",
  ],
] as const;
export const lifeGroups = [
  ["Nhận thức bản thân", "Self-awareness"],
  ["Năng lực cảm xúc", "Emotional Skills"],
  ["Năng lực quan hệ", "Interpersonal Skills"],
  ["Năng lực tư duy", "Cognitive Skills"],
  ["Năng lực quản trị cuộc sống", "Life Management"],
  ["Năng lực xã hội và công dân", "Social & Civic Skills"],
  ["Năng lực tư duy hợp lý", "Rational Thinking"],
  ["Năng lực điều hòa cảm xúc và hành vi", "Emotional & Behavioural Regulation"],
] as const;
export const clusters = [
  {
    vi: "Phát triển nhận thức",
    en: "Cognitive Development",
    domains: [
      ["Tìm tòi & khám phá", "Inquiry & Exploration"],
      ["Nhận thức & kiến tạo ý nghĩa", "Cognition & Sensemaking"],
    ],
  },
  {
    vi: "Phát triển cá nhân",
    en: "Personal Development",
    domains: [
      ["Giao tiếp & biểu đạt", "Communication & Expression"],
      ["Thấu hiểu bản thân & định hướng", "Self-Understanding & Direction"],
      ["Tính chủ động & quản trị nguồn lực", "Agency & Resource Management"],
    ],
  },
  {
    vi: "Phát triển thân thể & quan hệ",
    en: "Embodied & Relational Development",
    domains: [
      ["Nhận biết cơ thể & an sinh", "Embodied Awareness & Wellbeing"],
      ["Nhận biết tình huống & phân định rủi ro", "Situational Awareness & Risk Discernment"],
      ["Năng lực cảm xúc & quan hệ", "Emotional & Relational Competence"],
    ],
  },
  {
    vi: "Phát triển thích ứng",
    en: "Adaptive Development",
    domains: [["Điều hòa căng thẳng & thích ứng", "Stress Regulation & Adaptability"]],
  },
] as const;
export const frameworkStructure = {
  lifeGroups: 8,
  clusters: 4,
  domains: 9,
  subCompetencies: 36,
  status: "working-draft",
} as const;
export const foundationCourse = {
  slug: "understanding-yourself",
  status: "proposed",
  registrationOpen: false,
} as const;
export const navItems = [
  { to: "/about", vi: "Về chúng tôi", en: "About" },
  { to: "/framework", vi: "Khung năng lực", en: "Framework" },
  { to: "/learning", vi: "Cách học", en: "Learning" },
  { to: "/courses", vi: "Khóa học", en: "Courses" },
  { to: "/knowledge", vi: "Tri thức", en: "Knowledge" },
  { to: "/community", vi: "Cộng đồng", en: "Community" },
  { to: "/philosophy", vi: "Triết lý", en: "Philosophy" },
] as const;
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | ${brand}` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | ${brand}` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
