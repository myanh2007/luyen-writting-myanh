// IELTS Writing Task 2 Curriculum Data (Band 6.5 - 7.5 Bilingual)

export const TASK2_TOPICS = [
  {
    id: "opinion",
    taskPart: "Task 2",
    badge: "Quan điểm",
    title: "Opinion (Agree / Disagree)",
    shortTitle: "Opinion",
    subtitle: "To what extent do you agree or disagree? — Mục tiêu Band 6.5–7.5",
    summary:
      "Dạng Opinion yêu cầu đứng rõ về một lập trường ngay từ Mở bài và giữ nhất quán xuyên suốt 2 đoạn Thân bài cho tới Kết bài.",
    goldenTips: [
      "Chọn rõ 1 lập trường: Đồng ý hoàn toàn (100% Agree) hoặc Đồng ý một phần có điều kiện (Partly Agree — vẫn ưu tiên nghiêng hẳn về 1 phía để bài sắc nét).",
      "Mỗi đoạn Body chỉ phát triển 1–2 luận điểm sâu theo công thức PEEL: Point (Luận điểm) -> Explanation (Giải thích vì sao) -> Example (Ví dụ thực tế) -> Link.",
      "Tránh dùng 'I think' lặp lại quá nhiều; thay bằng 'It is evident that...', 'From my perspective...', 'Admittedly...'.",
      "Giữ độ dài tối thiểu 250–290 từ; phân bổ thời gian: 5 phút lập dàn ý, 30 phút viết, 5 phút soát lỗi ngữ pháp.",
    ],
    steps: [
      {
        step: "Bước 1: Introduction (2 câu)",
        vi: "Câu 1: Paraphrase bối cảnh đề bài. Câu 2 (Thesis): Trả lời trực tiếp mức độ đồng ý/phản đối và hé lộ 2 lý do chính.",
        formula: "While some argue that [view], I firmly believe that [position] due to [reason 1] and [reason 2].",
      },
      {
        step: "Bước 2: Body Paragraph 1 (Luận điểm chính 1)",
        vi: "Đưa ra lý do thuyết phục nhất bảo vệ quan điểm của bạn, giải thích cơ chế nhân quả và lấy ví dụ cụ thể.",
        formula: "First and foremost, [reason 1]. This is largely because [explanation], as evidenced by [example].",
      },
      {
        step: "Bước 3: Body Paragraph 2 (Luận điểm 2 hoặc Nhượng bộ phản biện)",
        vi: "Nêu thêm 1 luận điểm mạnh nữa (nếu đồng ý 100%) hoặc công nhận mặt đối lập rồi phản bác lại (nếu viết kiểu cân bằng Band 7.0+).",
        formula: "Admittedly, [counter-argument]. Nevertheless, [rebuttal / stronger reason 2].",
      },
      {
        step: "Bước 4: Conclusion (1–2 câu)",
        vi: "Khẳng định lại lập trường bằng từ ngữ khác với Mở bài và tóm gọn 2 ý chính. KHÔNG thêm ý mới.",
        formula: "In conclusion, despite [minor concession], I remain convinced that [restated position] because of [summary of reasons].",
      },
    ],
    phraseBank: [
      {
        step: "Intro / Thesis",
        phrase: "I strongly contend that / I am firmly convinced that...",
        meaning: "Tôi kiên quyết cho rằng / Tôi tin chắc rằng...",
        example: "While online platforms offer flexibility, I strongly contend that traditional classrooms remain irreplaceable.",
      },
      {
        step: "Body 1 (Topic)",
        phrase: "The primary justification for this view is that...",
        meaning: "Lý do chính cho quan điểm này là...",
        example: "The primary justification for this view is that face-to-face interaction fosters deeper engagement.",
      },
      {
        step: "Giải thích (Explain)",
        phrase: "This stems from the fact that... / Consequently, ...",
        meaning: "Điều này bắt nguồn từ thực tế rằng... / Hệ quả là...",
        example: "This stems from the fact that teachers can read students' body language and adjust explanations immediately.",
      },
      {
        step: "Nhượng bộ (Concession)",
        phrase: "Admittedly, proponents of [X] point out that... However, ...",
        meaning: "Phải thừa nhận rằng những người ủng hộ X chỉ ra... Tuy nhiên, ...",
        example: "Admittedly, virtual courses reduce commuting costs. However, they often suffer from high dropout rates.",
      },
      {
        step: "Conclusion",
        phrase: "In light of the aforementioned reasons, it is clear that...",
        meaning: "Xét trên những lý do đã nêu, rõ ràng là...",
        example: "In light of the aforementioned reasons, digital tools should supplement rather than replace physical schools.",
      },
    ],
    exercises: [
      {
        id: "opinion",
        writingTypeLabel: "Task 2 — Opinion (Online vs. Traditional Education)",
        title: "Online Learning Replacing Traditional Classrooms",
        prompt:
          "Some people believe that online education will soon completely replace traditional classroom learning. To what extent do you agree or disagree?",
        targetWords: 250,
        guidedSteps: [
          {
            id: "intro",
            title: "Bước 1: Paraphrase & Thesis Statement",
            instruction: "Paraphrase đề bài + nêu rõ lập trường (ví dụ: không đồng ý việc thay thế HOÀN TOÀN vì tương tác trực tiếp và kỷ luật học tập).",
            placeholder: "It is often argued that digital learning platforms will...",
            hint: "It is often argued that digital learning platforms will eventually render physical classrooms obsolete. While online education offers undeniable convenience, I strongly disagree that it can completely replace traditional schooling due to the vital role of human interaction and structured discipline.",
          },
          {
            id: "body1",
            title: "Bước 2: Lập ý Body 1 (Tương tác thầy-trò & kỹ năng xã hội)",
            instruction: "Viết câu chủ đề + giải thích tại sao học trực tiếp giúp phát triển giao tiếp, làm việc nhóm và nhận phản hồi tức thì.",
            placeholder: "First and foremost, physical classrooms provide...",
            hint: "First and foremost, physical classrooms cultivate irreplaceable interpersonal skills and immediate academic feedback. In a face-to-face setting, teachers can detect confusion through students' expressions and adapt their instruction on the spot, while group projects teach teamwork and empathy that video calls fail to replicate.",
          },
          {
            id: "body2",
            title: "Bước 3: Lập ý Body 2 (Nhượng bộ lợi ích Online + Phản biện bằng tính kỷ luật)",
            instruction: "Thừa nhận học online tiện lợi, rẻ hơn, nhưng phản biện rằng thiếu môi trường kỷ luật khiến nhiều người mất tập trung hoặc bỏ cuộc.",
            placeholder: "Admittedly, online courses allow learners to...",
            hint: "Admittedly, online courses offer remarkable flexibility and cost savings, enabling students in remote areas to access quality lectures. Nevertheless, studying solely behind a screen requires extraordinary self-discipline; without a structured classroom environment, many learners easily succumb to digital distractions and isolation.",
          },
          {
            id: "conclusion",
            title: "Bước 4: Viết Conclusion",
            instruction: "Khẳng định lại: giáo dục trực tuyến chỉ nên bổ trợ (complement), không thể thay thế hoàn toàn lớp học truyền thống.",
            placeholder: "In conclusion, although online education...",
            hint: "In conclusion, although online education will continue to grow as a valuable supplement, I firmly believe it will never fully replace traditional classrooms because human connection and structured learning remain essential.",
          },
        ],
        modelAnswer: `It is often argued that digital learning platforms will eventually render physical classrooms obsolete. While online education provides undeniable convenience, I strongly disagree that it can completely replace traditional schooling due to the irreplaceable value of human interaction and structured discipline.

First and foremost, physical classrooms foster vital interpersonal skills and real-time academic support that virtual screens cannot replicate. When teachers and students share the same room, instructors can read subtle body language, notice confusion immediately, and tailor their explanations accordingly. Furthermore, daily collaboration in group discussions and extracurricular activities nurtures teamwork, empathy, and communication skills—competencies that are critical in adult workplaces yet difficult to develop in isolation online.

Admittedly, proponents of e-learning highlight its affordability and geographic flexibility, allowing learners from remote regions to attend top-tier courses at their own pace. Nevertheless, relying exclusively on self-directed study demands exceptional self-motivation. Without the physical presence of peers and a fixed timetable, a large proportion of students struggle with procrastination, digital distractions, and declining completion rates, particularly at younger ages or in practical subjects requiring laboratory equipment.

In conclusion, although online learning will undoubtedly play an increasingly prominent role as a complementary tool, I remain convinced that traditional classrooms will endure because face-to-face mentorship and social development remain fundamental to effective education.`,
      },
    ],
  },

  {
    id: "discussion",
    taskPart: "Task 2",
    badge: "Thảo luận 2 chiều",
    title: "Discussion (Discuss Both Views)",
    shortTitle: "Discussion",
    subtitle: "Discuss both views and give your own opinion — Mục tiêu Band 6.5–7.5",
    summary:
      "Dạng Discussion bắt buộc phải phân tích khách quan CẢ HAI luồng quan điểm trong đề bài, đồng thời thể hiện rõ bạn nghiêng về phía nào ở Mở bài, Body 2 và Kết bài.",
    goldenTips: [
      "Mở bài BẮT BUỘC nêu đủ 2 quan điểm + quan điểm cá nhân ngay ở câu Thesis (nếu giấu quan điểm tới Kết bài sẽ mất điểm Task Response).",
      "Mẹo sắp xếp Body mượt mà: Body 1 phân tích quan điểm bạn KHÔNG chọn (khách quan: 'Proponents of... argue that...'); Body 2 phân tích quan điểm bạn ỦNG HỘ ('However, I align with the view that...').",
      "Tránh thiên vị quá mức ở Body 1: hãy giải thích lý do hợp lý khiến người khác nghĩ vậy trước khi đưa ra lập luận mạnh hơn ở Body 2.",
      "Dùng các từ chuyển ý khách quan: On the one hand / Proponents of the former view / Conversely / From my standpoint.",
    ],
    steps: [
      {
        step: "Bước 1: Introduction (2 câu)",
        vi: "Giới thiệu cuộc tranh luận gồm 2 luồng ý kiến và khẳng định ngay bạn nghiêng về quan điểm nào.",
        formula: "While some people believe that [View A], others contend that [View B]. Personally, I side with the latter/former view because [reason].",
      },
      {
        step: "Bước 2: Body 1 (Phân tích View A — khách quan)",
        vi: "Giải thích vì sao một bộ phận ủng hộ View A (dùng giọng văn trung lập, tránh dùng 'I' ở đoạn này).",
        formula: "On the one hand, advocates of [View A] argue that... This is mainly because...",
      },
      {
        step: "Bước 3: Body 2 (Phân tích View B — quan điểm bạn ủng hộ)",
        vi: "Chuyển hướng bằng 'On the other hand', phân tích sâu View B và nhấn mạnh vì sao nó hợp lý/bền vững hơn.",
        formula: "On the other hand, I firmly believe that [View B] offers greater long-term benefits, primarily because...",
      },
      {
        step: "Bước 4: Conclusion (1–2 câu)",
        vi: "Tóm tắt giá trị của cả 2 phía và chốt lại quan điểm cá nhân của bạn.",
        formula: "In conclusion, although [View A] holds certain merits, I am convinced that [View B] is ultimately more effective.",
      },
    ],
    phraseBank: [
      {
        step: "Intro",
        phrase: "Opinion is divided on whether... / While some advocate..., others favour...",
        meaning: "Ý kiến đang chia rẽ về việc liệu... / Trong khi một số ủng hộ..., số khác thiên về...",
        example: "Opinion is divided on whether governments should prioritise public transport or expand road networks.",
      },
      {
        step: "Body 1 (View A)",
        phrase: "Proponents of the former approach maintain that...",
        meaning: "Những người ủng hộ cách tiếp cận thứ nhất cho rằng...",
        example: "Proponents of widening roads maintain that it offers immediate relief for private motorists.",
      },
      {
        step: "Body 2 (View B)",
        phrase: "Nevertheless, I align with those who argue that...",
        meaning: "Tuy vậy, tôi đồng tình với những người lập luận rằng...",
        example: "Nevertheless, I align with those who argue that investing in public transit delivers far greater sustainability.",
      },
      {
        step: "Liên kết",
        phrase: "Unlike [View A], which only..., [View B] addresses the root cause by...",
        meaning: "Khác với [A] chỉ..., [B] giải quyết tận gốc bằng cách...",
        example: "Unlike road expansion, which induces more traffic, rail systems move thousands of commuters cleanly.",
      },
      {
        step: "Conclusion",
        phrase: "All things considered, despite the appeal of [A], [B] remains the wiser path.",
        meaning: "Xét tổng thể, dù [A] có sức hút riêng, [B] vẫn là hướng đi khôn ngoan hơn.",
        example: "All things considered, despite the short-term appeal of wider highways, funding public transit is the wiser path.",
      },
    ],
    exercises: [
      {
        id: "discussion",
        writingTypeLabel: "Task 2 — Discussion (Public Transport vs. Roads)",
        title: "Investing in Public Transport vs. Building Roads",
        prompt:
          "Some people think governments should spend money on improving public transport, while others believe building wider roads is a better solution to traffic problems. Discuss both views and give your own opinion.",
        targetWords: 250,
        guidedSteps: [
          {
            id: "intro",
            title: "Bước 1: Paraphrase 2 quan điểm + Nêu ý kiến cá nhân",
            instruction: "Giới thiệu 2 giải pháp (giao thông công cộng vs mở đường) và chọn rõ một phía (khuyên chọn Public Transport).",
            placeholder: "Traffic congestion has sparked debate over whether governments should...",
            hint: "Growing urban congestion has sparked debate over whether public funds are better spent on upgrading mass transit or constructing wider roads. While expanding road capacity offers short-term relief, I believe prioritising public transport is a far more sustainable solution.",
          },
          {
            id: "body1",
            title: "Bước 2: Body 1 — Lý do người ta muốn xây đường rộng hơn",
            instruction: "Giải thích khách quan: giúp xe cộ thoát ùn tắc cục bộ, hỗ trợ vận tải hàng hóa và người dân ở vùng chưa có xe buýt.",
            placeholder: "On the one hand, supporters of building wider roads argue that...",
            hint: "On the one hand, supporters of building wider roads argue that additional lanes directly alleviate bottlenecks and speed up commercial freight delivery. Furthermore, in suburban or rural areas lacking metro networks, well-maintained highways remain essential for commuters who rely on private vehicles.",
          },
          {
            id: "body2",
            title: "Bước 3: Body 2 — Lý do bạn ủng hộ Public Transport",
            instruction: "Nêu phản biện 'induced demand' (càng mở đường càng nhiều ô tô) và lợi ích dài hạn của tàu điện/xe buýt (chở đông, giảm khí thải).",
            placeholder: "On the other hand, I firmly contend that investing in public transport...",
            hint: "On the other hand, I firmly contend that investing in reliable buses and metro lines addresses the root cause of congestion. Widening roads often encourages more citizens to buy cars, quickly refilling the extra space. By contrast, a single train can replace hundreds of private vehicles, dramatically cutting both gridlock and carbon emissions.",
          },
          {
            id: "conclusion",
            title: "Bước 4: Conclusion",
            instruction: "Tóm tắt 2 bên và khẳng định ưu tiên ngân sách cho giao thông công cộng.",
            placeholder: "In conclusion, although road expansion can temporarily...",
            hint: "In conclusion, although road expansion can temporarily ease traffic in underserved regions, I remain convinced that investing in public transport offers the most effective long-term remedy for urban congestion.",
          },
        ],
        modelAnswer: `Growing urban congestion has sparked intense debate over whether public funds are better spent on upgrading public transport or constructing wider roads. While expanding road networks can provide temporary relief, I firmly believe that prioritising mass transit is a far more effective and sustainable solution.

On the one hand, advocates of building wider roads point out that increasing lane capacity directly eases bottlenecks at busy intersections and accelerates the movement of commercial freight. Moreover, in outer suburbs or rural districts where rail coverage is sparse, private cars are often the only practical mode of travel, meaning improved highways deliver immediate convenience to local residents and businesses.

On the other hand, I align with the view that public transport tackles urban gridlock at its source. Urban planning studies consistently show that widening roads induces additional traffic, as easier driving conditions motivate more people to purchase private vehicles, soon restoring congestion to previous levels. Conversely, high-frequency metro lines, trams, and dedicated bus lanes can transport thousands of commuters simultaneously while occupying a fraction of the road space. As a bonus, shifting citizens away from personal cars substantially lowers air pollution and urban noise.

In conclusion, although targeted road improvements remain useful in poorly connected regions, I am convinced that governments should allocate the majority of transport budgets to efficient public transit systems in order to achieve lasting relief from traffic and environmental harm.`,
      },
    ],
  },

  {
    id: "adv-disadv",
    taskPart: "Task 2",
    badge: "Lợi & Hại",
    title: "Advantages & Disadvantages",
    shortTitle: "Adv / Disadv",
    subtitle: "Do the advantages outweigh the disadvantages? — Mục tiêu Band 6.5–7.5",
    summary:
      "Chú ý đọc kỹ câu hỏi: nếu đề hỏi 'Do the advantages outweigh the disadvantages?', bạn BẮT BUỘC phải cân đong xem bên nào nặng ký hơn ngay ở Mở bài và Kết bài.",
    goldenTips: [
      "Nếu đề hỏi 'outweigh', đặt bên YẾU hơn ở Body 1 (ngắn gọn hơn hoặc chỉ 1–2 ý phụ) và đặt bên MẠNH hơn ở Body 2 để tạo cao trào thuyết phục.",
      "Đừng liệt kê 4–5 lợi ích gạch đầu dòng nông cạn; mỗi đoạn chỉ cần 2 ý chất lượng kèm giải thích sâu.",
      "Từ vựng cân đo: outweigh, eclipse, far surpass, pale in comparison to, offset, mitigate.",
      "Tránh lặp từ 'advantage/disadvantage' liên tục — thay bằng: benefit, merit, upside vs. drawback, downside, pitfall.",
    ],
    steps: [
      {
        step: "Bước 1: Introduction (2 câu)",
        vi: "Paraphrase xu hướng trong đề + trả lời trực tiếp xem mặt lợi có vượt trội mặt hại hay không.",
        formula: "[Trend] has become increasingly prevalent. Despite certain drawbacks regarding [X], I believe its benefits far outweigh the downsides.",
      },
      {
        step: "Bước 2: Body 1 (Bên yếu hơn — ví dụ Disadvantages)",
        vi: "Thừa nhận những bất lợi/rủi ro tồn tại một cách khách quan, nêu cách giảm nhẹ nếu có.",
        formula: "Admittedly, [Trend] introduces several notable drawbacks, foremost among which is...",
      },
      {
        step: "Bước 3: Body 2 (Bên mạnh hơn — ví dụ Advantages)",
        vi: "Phân tích 2 lợi ích lớn mang tính dài hạn (kinh tế, năng suất, chất lượng sống) để chứng minh chúng áp đảo Body 1.",
        formula: "Nevertheless, these concerns are eclipsed by the substantial benefits, particularly in terms of...",
      },
      {
        step: "Bước 4: Conclusion (1–2 câu)",
        vi: "Khẳng định lại bên thắng thế và có thể gợi ý điều kiện nhỏ để phát huy mặt lợi.",
        formula: "In conclusion, while [drawback] cannot be overlooked, the advantages of [Trend] clearly outweigh its disadvantages.",
      },
    ],
    phraseBank: [
      {
        step: "Intro (Outweigh)",
        phrase: "the merits far outweigh any associated pitfalls",
        meaning: "Những lợi ích vượt xa mọi bất cập đi kèm",
        example: "Despite valid concerns over isolation, the merits of remote work far outweigh any associated pitfalls.",
      },
      {
        step: "Body 1 (Hại)",
        phrase: "One undeniable drawback is that... / poses challenges in terms of...",
        meaning: "Một nhược điểm không thể phủ nhận là... / đặt ra thách thức về...",
        example: "One undeniable drawback is that working from home can blur the boundary between work and rest.",
      },
      {
        step: "Body 2 (Lợi áp đảo)",
        phrase: "However, these downsides pale in comparison to...",
        meaning: "Tuy nhiên, những mặt trái này trở nên nhỏ bé khi so với...",
        example: "However, these downsides pale in comparison to the immense time savings and productivity gains.",
      },
      {
        step: "Phát triển ý",
        phrase: "This translates into... / thereby enabling [group] to...",
        meaning: "Điều này chuyển hóa thành... / qua đó giúp [nhóm] có thể...",
        example: "Eliminating daily commutes translates into lower stress levels, thereby enabling employees to achieve better work-life balance.",
      },
      {
        step: "Conclusion",
        phrase: "On balance, the upsides clearly eclipse the drawbacks.",
        meaning: "Cân nhắc tổng thể, những mặt tích cực rõ ràng lấn át nhược điểm.",
        example: "On balance, provided firms foster regular virtual check-ins, the upsides of remote work clearly eclipse the drawbacks.",
      },
    ],
    exercises: [
      {
        id: "adv-disadv",
        writingTypeLabel: "Task 2 — Advantages & Disadvantages (Remote Work)",
        title: "Remote Working Becoming the Standard",
        prompt:
          "In many countries, working from home is becoming increasingly common for office workers. Do the advantages of this trend outweigh the disadvantages?",
        targetWords: 250,
        guidedSteps: [
          {
            id: "intro",
            title: "Bước 1: Paraphrase & Trả lời câu hỏi 'Outweigh'",
            instruction: "Nêu xu hướng làm việc từ xa đang phổ biến và khẳng định mặt lợi vượt trội (hoặc ngược lại).",
            placeholder: "Remote working has rapidly evolved into...",
            hint: "Remote working has rapidly evolved from a rare perk into a mainstream arrangement across many industries. Although this shift presents certain drawbacks such as social isolation, I believe its advantages for both employees and businesses far outweigh the disadvantages.",
          },
          {
            id: "body1",
            title: "Bước 2: Body 1 — Phân tích mặt hại (Bên yếu hơn)",
            instruction: "Trình bày 2 nhược điểm thực tế: cảm giác cô lập / khó gắn kết đội nhóm và ranh giới công việc–cuộc sống bị mờ nhạt.",
            placeholder: "Admittedly, working from home carries several notable downsides...",
            hint: "Admittedly, working from home carries several notable downsides. Without daily face-to-face interactions, staff—especially newcomers—may feel isolated and struggle to collaborate spontaneously. Additionally, living and working in the same space can blur professional boundaries, tempting employees to check emails late into the evening.",
          },
          {
            id: "body2",
            title: "Bước 3: Body 2 — Phân tích mặt lợi (Bên mạnh hơn)",
            instruction: "Chứng minh lợi ích vượt trội: tiết kiệm hàng giờ di chuyển & chi phí đi lại, tăng năng suất, và doanh nghiệp tiết kiệm thuê văn phòng / tuyển nhân tài toàn cầu.",
            placeholder: "Nevertheless, these challenges are eclipsed by...",
            hint: "Nevertheless, these challenges are eclipsed by the profound benefits of remote work. For employees, eliminating lengthy daily commutes saves both money and hours of time, reducing stress and improving work-life balance. Meanwhile, employers benefit from significantly lower office overhead costs and access to a borderless talent pool, often resulting in higher staff retention and productivity.",
          },
          {
            id: "conclusion",
            title: "Bước 4: Conclusion",
            instruction: "Tổng kết: dù có rủi ro về giao tiếp nhưng hoàn toàn có thể kiểm soát, nên lợi ích vẫn lớn hơn hẳn.",
            placeholder: "In conclusion, while isolation and overwork...",
            hint: "In conclusion, while isolation and blurred work boundaries require mindful management, the economic, environmental, and lifestyle advantages of remote working clearly outweigh its disadvantages.",
          },
        ],
        modelAnswer: `Remote working has rapidly evolved from an occasional perk into a mainstream practice across modern offices. Although this shift introduces valid concerns regarding social isolation and blurred personal boundaries, I believe its advantages for both workers and employers clearly outweigh the disadvantages.

Admittedly, working exclusively from home entails several drawbacks. Firstly, the absence of casual face-to-face conversations can weaken team cohesion and make mentoring junior colleagues far less intuitive. Moreover, when the bedroom or living room doubles as an office, employees may struggle to mentally disconnect after hours, leading to creeping burnout if boundaries are not deliberately maintained.

Nevertheless, these pitfalls are eclipsed by the substantial economic and lifestyle benefits of remote work. Eliminating gruelling daily commutes frees up hours each week and cuts transport expenses, allowing staff to devote more time to family, exercise, and rest—factors that consistently boost job satisfaction and focus. From a corporate perspective, remote arrangements drastically reduce commercial rent and utility bills while enabling companies to recruit top talent regardless of geographic borders. As an added societal bonus, fewer commuters on the road also mean reduced traffic congestion and lower carbon emissions.

In conclusion, while isolation and work-life overlap remain challenges that require thoughtful company policies, the vast gains in flexibility, cost efficiency, and well-being mean that the advantages of remote working decisively outweigh its disadvantages.`,
      },
    ],
  },

  {
    id: "problem-solution",
    taskPart: "Task 2",
    badge: "Cause - Solution",
    title: "Problem / Cause & Solution",
    shortTitle: "Problem - Solution",
    subtitle: "What are the causes/problems and how can this be solved? — Band 6.5–7.5",
    summary:
      "Dạng Problem/Cause & Solution đòi hỏi tính LOGIC 1-1: Giải pháp ở Body 2 phải trực tiếp xử lý được Nguyên nhân/Vấn đề đã nêu ở Body 1, và chỉ rõ AI là người thực hiện giải pháp.",
    goldenTips: [
      "Kiểm tra kỹ đề hỏi 'Causes + Solutions' (Nguyên nhân + Giải pháp) hay 'Problems + Solutions' (Hệ quả/Vấn đề + Giải pháp) để trả lời đúng trọng tâm.",
      "Quy tắc vàng: 2 nguyên nhân (hoặc vấn đề) ở Body 1 phải khớp cặp với 2 giải pháp tương ứng ở Body 2.",
      "Giải pháp phải thực tế và gắn chủ thể rõ ràng (Governments should..., Companies ought to..., Individuals can...), tránh nói chung chung sáo rỗng.",
      "Động từ & cụm từ ăn điểm: stem from, exacerbate, curb, mitigate, implement stringent regulations, subsidise.",
    ],
    steps: [
      {
        step: "Bước 1: Introduction (2 câu)",
        vi: "Paraphrase hiện tượng thực tế và nêu câu định hướng rằng bài viết sẽ phân tích các nguyên nhân/vấn đề chính cùng giải pháp khả thi.",
        formula: "[Issue] has become a pressing concern worldwide. This essay will examine the underlying causes/problems and propose practical measures to address it.",
      },
      {
        step: "Bước 2: Body 1 (Causes hoặc Problems — 2 ý)",
        vi: "Phân tích 2 nguyên nhân/vấn đề rõ rệt nhất kèm dẫn chứng thực tế.",
        formula: "The primary factor driving [issue] is [Cause 1]. In addition, [Cause 2] further exacerbates the situation.",
      },
      {
        step: "Bước 3: Body 2 (Solutions tương ứng — 2 ý)",
        vi: "Đề xuất giải pháp cấp vĩ mô (Chính phủ/Luật/Hạ tầng) và cấp cộng đồng/cá nhân, nêu rõ cơ chế phát huy tác dụng.",
        formula: "To tackle these challenges, governments should first [Solution 1]. Equally important is [Solution 2], which helps...",
      },
      {
        step: "Bước 4: Conclusion (1–2 câu)",
        vi: "Nhắc lại cốt lõi vấn đề và khẳng định nếu phối hợp đồng bộ các giải pháp trên thì tình hình sẽ cải thiện.",
        formula: "In conclusion, [issue] is mainly driven by [causes], yet coordinated action from [actors] can effectively alleviate the problem.",
      },
    ],
    phraseBank: [
      {
        step: "Intro",
        phrase: "has escalated into a pressing urban challenge / warrants urgent attention",
        meaning: "Đã leo thang thành thách thức đô thị cấp bách / đòi hỏi sự quan tâm khẩn thiết",
        example: "Urban air pollution has escalated into a pressing challenge that warrants urgent policy attention.",
      },
      {
        step: "Body 1 (Nguyên nhân)",
        phrase: "can largely be attributed to... / is further compounded by...",
        meaning: "Phần lớn bắt nguồn từ... / bị làm trầm trọng thêm bởi...",
        example: "Severe smog can largely be attributed to surging private vehicle ownership and industrial emissions.",
      },
      {
        step: "Body 2 (Giải pháp)",
        phrase: "A viable remedy would be for [governments] to impose/subsidise...",
        meaning: "Một giải pháp khả thi là [chính phủ] áp đặt/trợ giá...",
        example: "A viable remedy would be for city authorities to subsidise electric buses and impose congestion charges.",
      },
      {
        step: "Tác động giải pháp",
        phrase: "Such measures would incentivise citizens to... / curb emissions significantly",
        meaning: "Những biện pháp này sẽ khuyến khích người dân... / kiềm chế khí thải đáng kể",
        example: "Expanding safe cycling lanes would incentivise commuters to abandon short car journeys.",
      },
      {
        step: "Conclusion",
        phrase: "Through concerted efforts by both policymakers and citizens, ...",
        meaning: "Thông qua nỗ lực chung của cả nhà làm luật và người dân, ...",
        example: "Through concerted efforts by policymakers and citizens, cities can restore cleaner air.",
      },
    ],
    exercises: [
      {
        id: "problem-solution",
        writingTypeLabel: "Task 2 — Cause & Solution (Urban Air Pollution)",
        title: "Rising Air Pollution in Major Cities",
        prompt:
          "Air pollution in many large cities has reached dangerous levels. What are the main causes of this problem, and what measures can be taken to tackle it?",
        targetWords: 250,
        guidedSteps: [
          {
            id: "intro",
            title: "Bước 1: Paraphrase & Câu định hướng bài viết",
            instruction: "Diễn đạt lại tình trạng ô nhiễm không khí nghiêm trọng ở đô thị lớn và nêu rõ sẽ phân tích nguyên nhân + giải pháp.",
            placeholder: "Air quality in major metropolises has deteriorated...",
            hint: "Air quality in major metropolises worldwide has deteriorated to hazardous levels. This phenomenon stems primarily from heavy reliance on fossil-fuel vehicles and unregulated industrial activity, yet it can be mitigated through stricter legislation and green infrastructure investment.",
          },
          {
            id: "body1",
            title: "Bước 2: Body 1 — 2 Nguyên nhân chính",
            instruction: "Phân tích (1) mật độ xe cá nhân chạy xăng dầu tăng vọt và (2) nhà máy/xây dựng quanh đô thị xả thải thiếu kiểm soát.",
            placeholder: "There are two principal drivers behind urban air pollution...",
            hint: "There are two principal drivers behind worsening urban air pollution. Foremost is the rapid growth in private petrol and diesel vehicles, which release enormous quantities of nitrogen oxides and fine particulate matter during daily traffic jams. Compounding this issue is rapid industrialisation and construction near city centres, where factories often burn fossil fuels without adequate filtration systems.",
          },
          {
            id: "body2",
            title: "Bước 3: Body 2 — 2 Giải pháp khớp cặp",
            instruction: "Giải pháp cho xe cộ (phát triển metro/xe buýt điện + thu phí nội đô) & giải pháp cho nhà máy (luật môi trường nghiêm + chuyển dịch năng lượng sạch).",
            placeholder: "Addressing this crisis requires decisive action from...",
            hint: "Addressing this crisis requires decisive action from municipal governments. First, cities should heavily subsidise electric public transport and introduce congestion charges on polluting cars, thereby nudging commuters toward cleaner travel. Second, authorities must enforce strict emission caps on factories, imposing heavy fines on violators while offering tax incentives for switching to solar or wind power.",
          },
          {
            id: "conclusion",
            title: "Bước 4: Conclusion",
            instruction: "Tóm tắt nguyên nhân & khẳng định hiệu quả khi kết hợp chính sách giao thông xanh và kiểm soát công nghiệp.",
            placeholder: "In conclusion, dangerous urban smog is mainly fuelled by...",
            hint: "In conclusion, dangerous urban air pollution is mainly fuelled by vehicle exhaust and industrial emissions, but a combination of greener transit and rigorous environmental enforcement can substantially restore air quality.",
          },
        ],
        modelAnswer: `Air quality in major metropolises worldwide has deteriorated to hazardous levels in recent decades. This environmental crisis stems primarily from heavy reliance on fossil-fuel transport and insufficiently regulated industrial activity, yet it can be effectively mitigated through greener transit policies and stricter emission laws.

There are two principal causes behind severe urban air pollution. Foremost is the explosive growth in private petrol and diesel vehicles. In densely populated cities, millions of cars crawl through daily gridlock, releasing continuous streams of nitrogen oxides and fine particulate matter that linger in the atmosphere. Compounding vehicle exhaust is the concentration of manufacturing plants and construction sites on urban outskirts, many of which still burn coal or oil without modern filtration technologies due to lax oversight.

Tackling this problem demands coordinated action from city authorities and businesses. To curb traffic-related emissions, governments should invest heavily in affordable electric buses and metro networks while introducing congestion charges or low-emission zones to discourage unnecessary car journeys. Simultaneously, policymakers must enforce stringent emission standards on factories—levying substantial fines on non-compliant firms while offering tax rebates to industries that transition to renewable energy sources.

In conclusion, while urban air pollution is largely driven by vehicle exhaust and industrial output, combining accessible green public transport with rigorous environmental regulation offers a practical pathway toward cleaner, healthier cities.`,
      },
    ],
  },

  {
    id: "two-part",
    taskPart: "Task 2",
    badge: "2 câu hỏi phụ",
    title: "Two-part Question (Direct Questions)",
    shortTitle: "Two-part",
    subtitle: "Trả lời 2 câu hỏi trực tiếp khác nhau trong cùng đề — Band 6.5–7.5",
    summary:
      "Dạng Two-part (Double Question) cực dễ viết mạch lạc nếu bạn dành trọn Body 1 trả lời Câu hỏi 1 và Body 2 trả lời Câu hỏi 2 — tuyệt đối không bỏ sót câu hỏi nào.",
    goldenTips: [
      "Mở bài BẮT BUỘC trả lời tóm tắt CẢ HAI câu hỏi trong câu Thesis (không viết câu sáo rỗng kiểu 'I will answer both questions below').",
      "Bố cục chuẩn: Body 1 = 100% Câu hỏi 1 (thường là Reasons/Causes); Body 2 = 100% Câu hỏi 2 (thường là Positive/Negative hoặc Effects).",
      "Kiểm tra cân đối dung lượng: 2 đoạn Body nên dài tương đương nhau (mỗi đoạn ~90–110 từ).",
      "Nếu câu hỏi 2 là 'Is this a positive or negative development?', hãy chọn rõ Positive hoặc Negative (hoặc cân bằng có kết luận rõ).",
    ],
    steps: [
      {
        step: "Bước 1: Introduction (2 câu)",
        vi: "Paraphrase hiện tượng trong đề và trả lời ngắn gọn cả 2 câu hỏi ngay trong câu Thesis.",
        formula: "[Phenomenon] is becoming widespread. This shift is largely driven by [Answer Q1], and overall I consider it a [positive/negative] development because [Answer Q2].",
      },
      {
        step: "Bước 2: Body 1 (Trả lời Câu hỏi 1)",
        vi: "Phát triển 2 ý chính trả lời trọn vẹn câu hỏi thứ nhất (ví dụ: nguyên nhân).",
        formula: "Several key factors explain why [phenomenon] occurs. First, ... Second, ...",
      },
      {
        step: "Bước 3: Body 2 (Trả lời Câu hỏi 2)",
        vi: "Chuyển sang trả lời trọn vẹn câu hỏi thứ hai (ví dụ: đánh giá tích cực hay tiêu cực kèm dẫn chứng).",
        formula: "From my perspective, this trend represents a predominantly [negative/positive] development because...",
      },
      {
        step: "Bước 4: Conclusion (1–2 câu)",
        vi: "Tóm tắt ngắn gọn câu trả lời cho cả 2 câu hỏi đã nêu.",
        formula: "In conclusion, [phenomenon] results from [Q1 summary], and its impact is largely [Q2 summary].",
      },
    ],
    phraseBank: [
      {
        step: "Intro (Thesis 2 vế)",
        phrase: "This trend can be traced back to..., and on balance I view it as a worrying/welcome development.",
        meaning: "Xu hướng này bắt nguồn từ..., và nhìn chung tôi xem đây là diễn biến đáng lo/đáng hoan nghênh.",
        example: "Reduced family time can be traced back to work pressures and digital distractions, and I view it as a worrying development.",
      },
      {
        step: "Body 1 (Q1)",
        phrase: "Chief among the reasons for this shift is...",
        meaning: "Đứng đầu trong các lý do dẫn đến sự thay đổi này là...",
        example: "Chief among the reasons for this shift is the increasingly competitive nature of modern careers.",
      },
      {
        step: "Body 2 (Q2)",
        phrase: "This development is detrimental/beneficial on several fronts.",
        meaning: "Diễn biến này gây hại/có lợi trên nhiều phương diện.",
        example: "In my view, this development is detrimental to both emotional well-being and social cohesion.",
      },
      {
        step: "Hệ quả",
        phrase: "Over time, this erodes... / widens the generational gap",
        meaning: "Theo thời gian, điều này làm xói mòn... / nới rộng khoảng cách thế hệ",
        example: "Over time, sharing fewer meals erodes emotional bonds and widens the generational gap.",
      },
      {
        step: "Conclusion",
        phrase: "To sum up, while driven by [Q1], this trend carries predominantly [Q2] consequences.",
        meaning: "Tóm lại, dù xuất phát từ [Q1], xu hướng này mang lại hệ quả chủ yếu là [Q2].",
        example: "To sum up, while driven by demanding schedules and screens, reduced family interaction has largely negative consequences.",
      },
    ],
    exercises: [
      {
        id: "two-part",
        writingTypeLabel: "Task 2 — Two-part Question (Family Time)",
        title: "Spending Less Time with Family",
        prompt:
          "Nowadays, people spend less and less time with their families. Why is this happening? Do you think this is a positive or negative development?",
        targetWords: 250,
        guidedSteps: [
          {
            id: "intro",
            title: "Bước 1: Paraphrase & Trả lời cả 2 câu hỏi trong Thesis",
            instruction: "Nêu rõ (Q1) lý do là áp lực công việc + thiết bị điện tử, và (Q2) đây là xu hướng tiêu cực (negative development).",
            placeholder: "In contemporary society, family members appear to...",
            hint: "In contemporary society, family members are spending noticeably less quality time together than in the past. This trend is primarily driven by demanding work schedules and pervasive digital entertainment, and I consider it a distinctly negative development due to its impact on emotional bonds and child upbringing.",
          },
          {
            id: "body1",
            title: "Bước 2: Body 1 — Trả lời Q1 (Tại sao ít thời gian cho gia đình?)",
            instruction: "Phân tích 2 nguyên nhân: (1) giờ làm việc kéo dài / đi làm xa vì chi phí sống tăng, (2) thói quen dán mắt vào điện thoại/mạng xã hội ngay cả khi ở nhà.",
            placeholder: "Several factors account for the decline in family time...",
            hint: "Several factors account for the steady decline in family interaction. First, rising living costs and fierce job competition compel many adults to work overtime or endure long commutes, leaving them exhausted on weekday evenings. Second, even when relatives are under the same roof, smartphones and streaming platforms often pull individuals into separate virtual worlds rather than shared conversations.",
          },
          {
            id: "body2",
            title: "Bước 3: Body 2 — Trả lời Q2 (Tích cực hay Tiêu cực?)",
            instruction: "Chứng minh đây là xu hướng tiêu cực: làm phai nhạt gắn kết tình cảm, người già cô đơn, trẻ em thiếu sự đồng hành và định hướng từ cha mẹ.",
            placeholder: "From my perspective, this shift is overwhelmingly negative...",
            hint: "From my perspective, this shift is overwhelmingly negative for society's emotional foundation. Regular family meals and conversations are essential for reducing stress and fostering a sense of belonging; without them, elderly relatives face heightened loneliness while children lose vital moral guidance and emotional security. Over time, weakened family ties can increase anxiety and widen generational misunderstandings.",
          },
          {
            id: "conclusion",
            title: "Bước 4: Conclusion",
            instruction: "Tóm tắt nguyên nhân (work & screens) và khẳng định lại đánh giá tiêu cực.",
            placeholder: "In conclusion, shrinking family time stems mainly from...",
            hint: "In conclusion, shrinking family time stems mainly from modern career pressures and digital distractions, and its long-term effects on mental well-being and family cohesion make it a regrettable trend.",
          },
        ],
        modelAnswer: `In contemporary society, family members appear to spend noticeably less quality time together than previous generations did. This shift is primarily driven by demanding work routines and pervasive digital entertainment, and I view it as a distinctly negative development because it weakens emotional bonds and family support systems.

Two key factors explain why household interaction has declined. First, rising living costs and intense workplace competition pressure many parents to work longer hours or take on lengthy commutes, leaving little energy for shared activities on weeknights. Second, even when family members are physically present in the same home, smartphones, social media, and on-demand streaming routinely absorb everyone's attention individually, replacing collective conversations and shared meals with silent screen time.

In my opinion, this trend carries predominantly harmful consequences for individuals and communities alike. Close family relationships act as a vital emotional buffer against daily stress; when meaningful contact diminishes, both adults and elderly relatives become more vulnerable to loneliness and mental fatigue. Furthermore, children who lack regular engagement and attentive guidance from their parents may struggle with emotional security and social communication, ultimately widening the generational gap.

In conclusion, the reduction in family time is largely the product of economic pressures and digital habits, and because it erodes emotional closeness and youth well-being, it represents an undesirable shift in modern life.`,
      },
    ],
  },
];
