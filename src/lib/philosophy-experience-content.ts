import type { Language } from "./site-content";

type Bilingual = Record<Language, string>;
type Pillar = { id: string; label: string; tag: Bilingual; title: Bilingual; description: Bilingual; takeaway: Bilingual };
type Comparison = { aspect: Bilingual; traditional: Bilingual; ours: Bilingual };
type Principle = { number: string; title: Bilingual; summary: Bilingual; detail: Bilingual; reflection: Bilingual };

export const philosophyPillars: Pillar[] = [
  {
    "id": "genius",
    "label": "Genius",
    "tag": {
      "vi": "NHẬN DIỆN TIỀM NĂNG",
      "en": "RECOGNIZING POTENTIAL"
    },
    "title": {
      "vi": "Mỗi người sở hữu một cấu trúc tạo giá trị độc bản.",
      "en": "Everyone has a unique structure for creating value."
    },
    "description": {
      "vi": "Ở đây, Genius không có nghĩa là \"thiên tài xuất chúng\" hay một năng khiếu bẩm sinh hiếm gặp. Chúng tôi định nghĩa Genius là tổ hợp riêng biệt gồm phẩm chất, cách tư duy và phương thức tạo ra giá trị của từng cá nhân. Khi hiểu rõ cấu trúc của chính mình, bạn ngừng việc cố gắng sửa chữa bản thân để giống một khuôn mẫu có sẵn, và bắt đầu đầu tư đúng chỗ vào những gì mình có thể làm sâu sắc nhất.",
      "en": "Genius does not mean an exceptional prodigy or a rare inborn talent. We define it as each person’s distinct combination of qualities, ways of thinking and ways of creating value. Understanding your own structure helps you stop trying to fit a preset mold and invest in what you can do most deeply."
    },
    "takeaway": {
      "vi": "Bạn không thiếu năng lực — bạn chỉ đang dùng sai hệ quy chiếu.",
      "en": "You are not lacking capability — you may be using the wrong frame of reference."
    }
  },
  {
    "id": "human-development",
    "label": "Human Development",
    "tag": {
      "vi": "PHÁT TRIỂN NĂNG LỰC",
      "en": "DEVELOPING CAPABILITIES"
    },
    "title": {
      "vi": "Tiềm năng chỉ thực sự có ý nghĩa khi được chuyển hóa thành năng lực.",
      "en": "Potential becomes meaningful when it is developed into capability."
    },
    "description": {
      "vi": "Nhận ra điểm mạnh mới chỉ là điểm xuất phát. Để tiềm năng không dừng lại ở mức độ nhận thức, con người cần một quá trình rèn luyện có chủ đích thông qua trải nghiệm thực tế, phản tư sâu sắc và những điều kiện môi trường phù hợp. Human Development chính là cầu nối giúp bạn xây dựng nội lực vững vàng, làm chủ cảm xúc và linh hoạt thích nghi trước những biến động của cuộc sống.",
      "en": "Recognizing strengths is only a starting point. Potential needs deliberate practice through real experience, deep reflection and suitable environmental conditions. Human Development bridges awareness and capability, helping you build inner resources, manage emotions and adapt to life’s changes."
    },
    "takeaway": {
      "vi": "Kỹ năng là công cụ bạn cầm trên tay; năng lực là sức mạnh nằm bên trong bạn.",
      "en": "Skills are the tools in your hands; capability is the strength within you."
    }
  },
  {
    "id": "synarchy",
    "label": "Synarchy",
    "tag": {
      "vi": "KẾT NỐI & ĐỒNG KIẾN TẠO",
      "en": "CONNECTING & CO-CREATING"
    },
    "title": {
      "vi": "Hợp tác tự chủ thay vì phụ thuộc vào thứ bậc.",
      "en": "Autonomous cooperation rather than dependence on hierarchy."
    },
    "description": {
      "vi": "Khác với Hierarchy (hệ thống phân cấp nơi quyền lực và quyết định tập trung ở một đỉnh tháp), Synarchy là nguyên lý đồng kiến tạo dựa trên sự tự chủ và bình đẳng. Khi mỗi cá nhân đã nhận diện được Genius của mình và có đủ nội lực từ Human Development, họ có thể bước vào một tập thể với tâm thế chủ động: tôn trọng ranh giới của nhau, bổ trợ những mảnh ghép khác biệt và cùng tạo ra giá trị chung một cách minh bạch, có trách nhiệm.",
      "en": "Unlike Hierarchy, where power and decisions are concentrated at the top, Synarchy is a principle of co-creation grounded in autonomy and equality. Recognizing Genius and developing inner resources through Human Development allows people to contribute proactively: respecting boundaries, complementing differences and creating shared value transparently and responsibly."
    },
    "takeaway": {
      "vi": "Synarchy begins with Genius — Đồng kiến tạo bắt đầu từ sự thấu hiểu chính mình.",
      "en": "Synarchy begins with Genius — co-creation starts with understanding yourself."
    }
  }
];

export const philosophyComparisons: Comparison[] = [
  {
    "aspect": {
      "vi": "Mục tiêu cốt lõi",
      "en": "Core aim"
    },
    "traditional": {
      "vi": "Lấp đầy những điểm yếu để đạt được một bộ tiêu chuẩn chung của thị trường.",
      "en": "Fill weaknesses to meet a common set of market standards."
    },
    "ours": {
      "vi": "Nhận diện cấu trúc Genius để phát huy tối đa thế mạnh và bản sắc riêng.",
      "en": "Recognize your Genius structure to develop strengths and individual identity."
    }
  },
  {
    "aspect": {
      "vi": "Phương pháp học tập",
      "en": "Learning method"
    },
    "traditional": {
      "vi": "Ghi nhớ công thức, mẹo vặt và các bước xử lý tình huống có sẵn.",
      "en": "Memorize formulas, tips and preset steps for handling situations."
    },
    "ours": {
      "vi": "Xây dựng nội lực (Human Development) để tự phân tích và làm chủ mọi bối cảnh.",
      "en": "Build inner resources through Human Development to analyze situations and act with agency."
    }
  },
  {
    "aspect": {
      "vi": "Cách thức kết nối",
      "en": "Ways of connecting"
    },
    "traditional": {
      "vi": "Cạnh tranh để vượt lên hoặc tuân thủ thụ động theo sự phân cấp.",
      "en": "Compete to get ahead or passively comply with hierarchy."
    },
    "ours": {
      "vi": "Hợp tác tự chủ, giữ vững ranh giới và bổ trợ lẫn nhau (Synarchy).",
      "en": "Cooperate autonomously, maintain boundaries and complement one another (Synarchy)."
    }
  },
  {
    "aspect": {
      "vi": "Thước đo kết quả",
      "en": "Measure of outcomes"
    },
    "traditional": {
      "vi": "Số lượng chứng chỉ, kỹ năng liệt kê được trên hồ sơ cá nhân.",
      "en": "The number of certificates and skills listed on a résumé."
    },
    "ours": {
      "vi": "Sự vững vàng nội tâm, khả năng ra quyết định và chất lượng cuộc sống thực tế.",
      "en": "Inner steadiness, decision-making capability and real quality of life."
    }
  }
];

export const philosophyPrinciples: Principle[] = [
  {
    "number": "01",
    "title": {
      "vi": "Tính độc bản của cá nhân",
      "en": "Individual uniqueness"
    },
    "summary": {
      "vi": "Không có một lộ trình chuẩn nào đúng cho tất cả mọi người.",
      "en": "No standard pathway is right for everyone."
    },
    "detail": {
      "vi": "Mỗi người bước vào hành trình trưởng thành với một nền tảng, tốc độ và hệ giá trị khác nhau. Giáo dục không nên ép tất cả vào cùng một khuôn thước đo, mà cần cung cấp công cụ để từng cá nhân tự khám phá bản đồ của riêng mình.",
      "en": "Everyone grows from a different background, at a different pace and with different values. Education should not measure everyone against one mold; it should provide tools for individuals to discover their own map."
    },
    "reflection": {
      "vi": "Lần gần nhất bạn đưa ra một lựa chọn vì nó thực sự phù hợp với con người bạn, thay vì vì nó được số đông kỳ vọng là khi nào?",
      "en": "When did you last choose something because it genuinely suited you, rather than because others expected it?"
    }
  },
  {
    "number": "02",
    "title": {
      "vi": "Phát triển toàn diện",
      "en": "Holistic development"
    },
    "summary": {
      "vi": "Chiều hướng ra thế giới phải đi cùng chiều hướng vào bên trong.",
      "en": "Looking outward must go hand in hand with looking inward."
    },
    "detail": {
      "vi": "Một người có kỹ năng giao tiếp hay quản lý xuất sắc nhưng thiếu sự thấu hiểu cảm xúc và giá trị cốt lõi sẽ dễ rơi vào kiệt sức hoặc mất phương hướng. Chúng tôi phát triển song song cả năng lực tương tác bên ngoài (Life Skills) lẫn chiều sâu nội tâm bên trong (Human Development).",
      "en": "Excellent communication or management skills without emotional awareness and clarity of core values can lead to burnout or disorientation. We develop both outward interaction (Life Skills) and inward depth (Human Development)."
    },
    "reflection": {
      "vi": "Giữa việc \"làm tốt công việc\" và \"hiểu rõ mình đang cảm thấy gì\", phần nào đang chiếm nhiều năng lượng của bạn hơn?",
      "en": "Which takes more of your energy: doing your work well or understanding how you feel?"
    }
  },
  {
    "number": "03",
    "title": {
      "vi": "Năng lực chủ động của cá nhân",
      "en": "Individual agency"
    },
    "summary": {
      "vi": "Người học là chủ thể kiến tạo, không phải người tiếp nhận thụ động.",
      "en": "Learners are active creators, not passive recipients."
    },
    "detail": {
      "vi": "Không ai có thể phát triển thay cho bạn. Mọi chương trình học tại đây đều hướng đến việc trao lại quyền tự chủ: giúp bạn rèn luyện tư duy phản biện, khả năng tự đặt câu hỏi, tự lựa chọn và chịu trách nhiệm trọn vẹn với quyết định của chính mình.",
      "en": "Nobody can develop on your behalf. Our educational approach returns agency to learners through critical thinking, asking questions, making choices and taking responsibility for their decisions."
    },
    "reflection": {
      "vi": "Trong công việc hoặc học tập hiện tại, bạn đang chờ đợi một hướng dẫn có sẵn hay đang chủ động thiết kế cách làm của riêng mình?",
      "en": "Are you waiting for ready-made instructions, or actively designing your own approach to work or study?"
    }
  },
  {
    "number": "04",
    "title": {
      "vi": "Điều kiện phát triển",
      "en": "Conditions for development"
    },
    "summary": {
      "vi": "Con người trưởng thành tốt nhất trong một môi trường an toàn và minh bạch.",
      "en": "People grow best in a safe and transparent environment."
    },
    "detail": {
      "vi": "Hạt giống tốt cần đất lành để nảy mầm. Thay vì tạo ra áp lực cạnh tranh hay phán xét, nhiệm vụ của giáo dục là kiến tạo một không gian học tập đủ an toàn để người học dám thử nghiệm, dám sai, dám đối diện với sự thật về bản thân và nhận được những phản hồi mang tính xây dựng.",
      "en": "Good seeds need fertile soil. Rather than creating competitive pressure or judgment, education should offer a learning space safe enough to experiment, make mistakes, face truths about oneself and receive constructive feedback."
    },
    "reflection": {
      "vi": "Môi trường xung quanh hiện tại đang khuyến khích bạn bộc lộ con người thật, hay buộc bạn phải đeo một chiếc mặt nạ an toàn?",
      "en": "Does your environment encourage you to show your true self, or require you to wear a safe mask?"
    }
  },
  {
    "number": "05",
    "title": {
      "vi": "Phát triển suốt đời",
      "en": "Lifelong development"
    },
    "summary": {
      "vi": "Trưởng thành là một tiến trình liên tục, không phải một đích đến cố định.",
      "en": "Growth is an ongoing process, not a fixed destination."
    },
    "detail": {
      "vi": "Thế giới luôn thay đổi và chính bản thân chúng ta ở tuổi 20, 25 hay 35 cũng mang những trăn trở khác nhau. Giáo dục không kết thúc sau một khóa học; mục tiêu lớn nhất của chúng tôi là giúp bạn hình thành thói quen tự học, tự phản tư và tự điều chỉnh trong suốt cuộc đời.",
      "en": "The world keeps changing, and our concerns at 20, 25 or 35 change too. Education does not end with a course; its purpose is to nurture lifelong habits of self-directed learning, reflection and adjustment."
    },
    "reflection": {
      "vi": "Một niềm tin cũ nào về bản thân mà bạn nhận ra mình cần cập nhật lại ở giai đoạn hiện tại?",
      "en": "What old belief about yourself do you need to update at this stage of life?"
    }
  }
];

