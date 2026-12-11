// IELTS Writing Task 1 Curriculum Data (Band 6.5 - 7.5 Bilingual)
import { DIAGRAMS } from "./diagrams.js";

export const TASK1_TOPICS = [
  {
    id: "process",
    taskPart: "Task 1",
    badge: "Trọng tâm",
    title: "Process (Man-made & Natural)",
    shortTitle: "Process (2 mục)",
    subtitle: "Quy trình nhân tạo & Quy trình tự nhiên — Mục tiêu Band 6.5–7.5",
    summary:
      "Dạng Process yêu cầu mô tả tuần tự các bước biến đổi. Điểm ăn tiền nằm ở việc phân biệt đúng Man-made (Bị động, tuyến tính) và Natural (Chủ động, khép kín) cùng từ nối mạch lạc.",
    isDualProcess: true,

    comparisonTable: {
      title: "Bảng so sánh nhanh: Man-made vs. Natural (Dạy trong 2 phút)",
      rows: [
        {
          aspect: "Thì & Thể (Grammar)",
          manmade: "Hiện tại đơn BỊ ĐỘNG (is/are + V3/ed) vì có con người/máy móc tác động.",
          natural: "Hiện tại đơn CHỦ ĐỘNG (V-s/es) vì sinh vật/tự nhiên tự biến đổi.",
        },
        {
          aspect: "Tính chất chu trình",
          manmade: "Thường TUYẾN TÍNH (linear): có điểm đầu (nguyên liệu) và điểm cuối (thành phẩm).",
          natural: "Thường KHÉP KÍN (cyclical): vòng đời lặp lại liên tục, kết thúc quay về bước đầu.",
        },
        {
          aspect: "Từ khóa nối & trạng từ",
          manmade: "In order to, via, by means of, undergoes treatment, is fed into...",
          natural: "Over a period of, develops into, hatches into, migrates to, spawns...",
        },
        {
          aspect: "Lỗi học sinh hay mất điểm",
          manmade: "Quên chia bị động; liệt kê cụt lủn ('Next, X. Next, Y.') thiếu mệnh đề mục đích/kết quả.",
          natural: "Dùng sai bị động cho động vật ('the eggs are hatched' -> đúng: 'the eggs hatch').",
        },
      ],
    },

    processSections: [
      {
        id: "man-made",
        tag: "MỤC 1 • MAN-MADE PROCESS",
        title: "Quy trình nhân tạo / Sản xuất công nghiệp",
        theme: "amber",
        goldenTips: [
          "Ưu tiên Hiện tại đơn BỊ ĐỘNG (is/are + V3) kết hợp phân từ rút gọn (Once sorted, the bottles are...).",
          "Tuyệt đối KHÔNG thêm số liệu không có trong hình và KHÔNG nêu quan điểm cá nhân.",
          "Gộp 2–3 bước gần nhau vào 1 câu phức bằng 'before + V-ing', 'which is then...', hoặc 'in order to + V' để đạt Band 7.0+ Grammatical Range.",
          "Overview luôn nêu đủ 3 ý: Tổng số bước (overall, there are X stages), tính tuyến tính (linear), và Điểm đầu -> Điểm cuối.",
        ],
        steps: [
          {
            step: "Bước 1: Introduction (1 câu)",
            vi: "Paraphrase lại đề bài: đổi 'shows' -> 'illustrates / depicts', đổi 'how X is made' -> 'the linear process of producing / manufacturing X'.",
            formula: "The diagram illustrates the stages involved in the production/recycling of [X], from [raw material] to [final product].",
          },
          {
            step: "Bước 2: Overview (2 câu)",
            vi: "Khái quát tổng số giai đoạn, tính chất tuyến tính (man-made, linear) và nêu rõ điểm bắt đầu & kết thúc (hoặc chia làm 2 pha: chuẩn bị & chế biến).",
            formula: "Overall, the linear process comprises [X] main stages, beginning with [Stage 1] and culminating in [Final Stage].",
          },
          {
            step: "Bước 3: Body 1 (Nửa đầu quy trình)",
            vi: "Mô tả từ bước 1 đến giữa quy trình (thu gom, phân loại, làm sạch/sơ chế). Chú ý chỉ rõ địa điểm hoặc công cụ máy móc nếu hình có vẽ.",
            formula: "At the initial stage, [raw material] is [V3] before being [V3] in/at [place/machine].",
          },
          {
            step: "Bước 4: Body 2 (Nửa sau đến thành phẩm)",
            vi: "Mô tả quá trình xử lý nhiệt/hóa chất/đóng gói đến khi ra thành phẩm cuối cùng. Dùng từ nối chuyển pha rõ ràng.",
            formula: "Following this, the [material] undergoes [process] in order to [purpose], after which it is finally [V3] into [end product].",
          },
        ],
        phraseBank: [
          {
            step: "Intro",
            phrase: "illustrates the sequential stages involved in...",
            meaning: "Minh họa các giai đoạn liên tiếp trong quá trình...",
            example: "The diagram illustrates the sequential stages involved in recycling plastic bottles.",
          },
          {
            step: "Overview",
            phrase: "comprises [X] distinct stages, beginning with... and culminating in...",
            meaning: "Gồm X bước rõ rệt, bắt đầu bằng... và kết thúc ở...",
            example: "Overall, the linear process comprises eight distinct stages, beginning with collection and culminating in new consumer goods.",
          },
          {
            step: "Bước đầu",
            phrase: "At the outset / In the initial stage, [N] is/are + V3",
            meaning: "Ở giai đoạn đầu tiên, [N] được...",
            example: "At the outset, discarded bottles are placed in designated recycling bins.",
          },
          {
            step: "Nối bước",
            phrase: "Subsequently / Following this / Once + [S + is/are + V3], ...",
            meaning: "Tiếp theo / Sau khi [được làm gì], ...",
            example: "Once sorted by colour, the plastic is compressed into tight blocks.",
          },
          {
            step: "Gộp câu nâng cao",
            phrase: "... before being + V3 / ..., after which it is + V3",
            meaning: "... trước khi được... / ..., sau đó nó được...",
            example: "The blocks are crushed into small flakes before being thoroughly washed in a tank.",
          },
          {
            step: "Chỉ mục đích / Máy",
            phrase: "by means of [machine] / in order to + V / so as to transform it into...",
            meaning: "Bằng thiết bị... / nhằm mục đích biến nó thành...",
            example: "The pellets are heated in a furnace in order to form molten raw material.",
          },
          {
            step: "Bước cuối",
            phrase: "In the final step, [N] is moulded into / packaged for distribution.",
            meaning: "Ở bước cuối, [N] được đúc thành / đóng gói để phân phối.",
            example: "In the final step, the melted plastic is moulded into new bottles, bags, and pens.",
          },
        ],
      },
      {
        id: "natural",
        tag: "MỤC 2 • NATURAL PROCESS",
        title: "Quy trình tự nhiên / Vòng đời sinh vật",
        theme: "blue",
        goldenTips: [
          "Dùng Hiện tại đơn CHỦ ĐỘNG (larvae feed on..., eggs hatch into...). Chỉ dùng bị động khi có tác nhân bên ngoài (eggs are laid by the adult female).",
          "Nhấn mạnh tính KHÉP KÍN (cyclical / continuous natural cycle) trong câu Overview.",
          "BẮT BUỘC đưa các mốc thời gian (for 5–6 months), kích thước (3–8 cm) và môi trường sống (upper river / open sea) vào bài vì đó là 'số liệu' của dạng Natural.",
          "Đa dạng động từ biến thái sinh học: hatch into, develop into, transform into, grow into, reach maturity, spawn.",
        ],
        steps: [
          {
            step: "Bước 1: Introduction (1 câu)",
            vi: "Paraphrase đề bài: dùng 'depicts the natural life cycle of...' hoặc 'illustrates how [species] develops from... to...'.",
            formula: "The diagram depicts the natural life cycle of [the salmon], detailing its development across [X] stages.",
          },
          {
            step: "Bước 2: Overview (2 câu)",
            vi: "Nêu tính chất chu kỳ khép kín (cyclical process), tổng thời gian vòng đời (nếu có) và các môi trường sống chính đi qua.",
            formula: "Overall, this is a continuous cyclical process lasting roughly [duration], during which the organism inhabits [habitats] before the cycle repeats itself.",
          },
          {
            step: "Bước 3: Body 1 (Giai đoạn đầu đời)",
            vi: "Mô tả từ trứng/ấu trùng đến con non, nêu rõ nơi sinh sản, thời gian ấp và kích thước ban đầu.",
            formula: "The cycle begins when [eggs] are laid in [habitat]. After [duration], they hatch into [young form], measuring [size].",
          },
          {
            step: "Bước 4: Body 2 (Trưởng thành & Tái sinh sản)",
            vi: "Mô tả quá trình di cư sang môi trường mới, phát triển thành cá thể trưởng thành, quay về sinh sản và khép lại chu kỳ.",
            formula: "Over the next [duration], [organism] migrates to [new habitat], where it matures into an adult before returning to [origin] to spawn, and the cycle begins anew.",
          },
        ],
        phraseBank: [
          {
            step: "Intro",
            phrase: "depicts the biological life cycle of...",
            meaning: "Mô tả vòng đời sinh học của...",
            example: "The diagram depicts the biological life cycle of the salmon.",
          },
          {
            step: "Overview",
            phrase: "a continuous cyclical process consisting of [X] main phases",
            meaning: "Một chu trình khép kín liên tục gồm X pha chính",
            example: "Overall, this is a continuous cyclical process consisting of four main developmental phases.",
          },
          {
            step: "Sinh sản / Trứng",
            phrase: "lay eggs amongst... / eggs incubate for [time] before hatching into...",
            meaning: "Đẻ trứng giữa... / trứng ấp trong [thời gian] trước khi nở thành...",
            example: "Adult salmon lay eggs amongst reeds and small stones, where they incubate for around five months.",
          },
          {
            step: "Biến thái / Lớn lên",
            phrase: "hatch into / develop into / undergo a transformation into",
            meaning: "Nở thành / phát triển thành / trải qua biến đổi thành",
            example: "The fry gradually develop into smolt, reaching 12 to 15 centimetres in length.",
          },
          {
            step: "Thời gian & Kích thước",
            phrase: "over a period of [duration] / measuring approximately [size]",
            meaning: "Trong khoảng thời gian... / có kích thước xấp xỉ...",
            example: "Measuring just 3 to 8 centimetres, the young fish remain in the lower river for roughly four years.",
          },
          {
            step: "Di cư / Môi trường",
            phrase: "migrate downstream to / venture out into / return upstream to",
            meaning: "Di cư xuôi dòng tới / tiến ra ngoài / bơi ngược dòng trở về",
            example: "The smolt migrate out into the open sea, spending around five years there to mature.",
          },
          {
            step: "Khép vòng đời",
            phrase: "reach full maturity / spawn / and the cycle repeats itself anew",
            meaning: "Đạt độ trưởng thành / đẻ trứng / và chu kỳ lặp lại từ đầu",
            example: "Once fully grown, adult salmon swim back upstream to spawn, and the cycle repeats itself anew.",
          },
        ],
      },
    ],

    exercises: [
      {
        id: "process-manmade",
        writingTypeLabel: "Process — Man-made (Plastic Recycling)",
        toggleLabel: "Bài 1: Man-made (Tái chế chai nhựa)",
        theme: "amber",
        title: "Plastic Bottle Recycling Process",
        prompt:
          "The diagram below shows how plastic bottles are recycled. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
        diagramKey: "process-manmade",
        targetWords: 150,
        guidedSteps: [
          {
            id: "intro",
            title: "Bước 1: Viết Introduction (Paraphrase đề bài)",
            instruction: "Đổi 'shows how plastic bottles are recycled' sang cấu trúc danh từ hoặc quy trình tuyến tính.",
            placeholder: "Ví dụ: The diagram illustrates the various stages involved in...",
            hint: "The diagram illustrates the linear process by which used plastic bottles are collected and recycled into new consumer products.",
          },
          {
            id: "overview",
            title: "Bước 2: Viết Overview (Tổng số bước + Điểm đầu & Cuối)",
            instruction: "Nêu rõ tổng cộng 8 bước (man-made, linear), bắt đầu từ vứt chai vào thùng rác tái chế và kết thúc bằng sản xuất đồ mới.",
            placeholder: "Overall, this man-made process consists of...",
            hint: "Overall, the process comprises eight distinct stages, starting with the disposal of used bottles in recycling bins and ending with the manufacture of new items such as clothing, bags, and stationery.",
          },
          {
            id: "body1",
            title: "Bước 3: Lập câu mẫu Body 1 (Bước 1 → 4: Thu gom & Nén khối)",
            instruction: "Gộp bước 1-2 và bước 3-4 thành 2 câu bị động mượt mà (dùng 'before being', 'once').",
            placeholder: "At the initial stage, used plastic bottles are...",
            hint: "At the initial stage, discarded plastic bottles are placed in recycling bins before being collected by trucks and transported to a recycling centre. Once there, they are manually sorted by colour and plastic quality, after which they are compressed into dense solid blocks.",
          },
          {
            id: "body2",
            title: "Bước 4: Lập câu mẫu Body 2 (Bước 5 → 8: Rửa, Nung chảy & Đúc)",
            instruction: "Mô tả giai đoạn nghiền rửa, tạo hạt nhựa, nung chảy và đúc thành sản phẩm mới.",
            placeholder: "In the subsequent phase, the compressed blocks are...",
            hint: "In the subsequent phase, the compressed blocks are crushed into small flakes and thoroughly washed in a cleaning tank. These clean flakes are then processed into plastic pellets, which are heated and melted into raw material before finally being moulded into new products including bottles, bags, pens, and clothing.",
          },
        ],
        modelAnswer: `The diagram illustrates the linear process by which used plastic bottles are collected and recycled into new consumer products.

Overall, the man-made process comprises eight distinct stages, beginning with the disposal of discarded bottles into recycling bins and culminating in the manufacture of new items such as clothing, bags, and bottles.

At the initial stage, used plastic bottles are placed in designated recycling bins before being collected by trucks and transported to a recycling centre. Once delivered, the bottles are manually sorted according to their colour and plastic quality. Following this, the sorted plastic is compressed into tight, solid blocks to prepare for processing.

In the second half of the process, these blocks are crushed into small flakes and washed in a cleaning tank to remove impurities. The clean plastic is then converted into tiny pellets, which are subsequently heated until they melt into raw material. In the final stage, this molten plastic is moulded into a variety of finished goods, including new bottles, shopping bags, pens, and clothing.`,
      },
      {
        id: "process-natural",
        writingTypeLabel: "Process — Natural (Salmon Life Cycle)",
        toggleLabel: "Bài 2: Natural (Vòng đời cá hồi)",
        theme: "blue",
        title: "The Life Cycle of the Salmon",
        prompt:
          "The diagram below shows the life cycle of a species of large fish called the salmon. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
        diagramKey: "process-natural",
        targetWords: 150,
        guidedSteps: [
          {
            id: "intro",
            title: "Bước 1: Viết Introduction (Paraphrase đề bài)",
            instruction: "Dùng động từ 'depicts' hoặc 'illustrates' + 'the natural life cycle of the salmon'.",
            placeholder: "The diagram depicts the biological life cycle of...",
            hint: "The diagram depicts the biological life cycle of the salmon, detailing its developmental stages across river and ocean habitats.",
          },
          {
            id: "overview",
            title: "Bước 2: Viết Overview (Chu kỳ khép kín + Thời gian + 3 môi trường)",
            instruction: "Nhấn mạnh tính chất cyclical (khép kín), kéo dài khoảng 9–10 năm qua 3 nơi: thượng nguồn, hạ nguồn và biển khơi.",
            placeholder: "Overall, this is a continuous cyclical process...",
            hint: "Overall, this is a continuous cyclical process lasting roughly nine to ten years, during which the fish grows dramatically in size while migrating across three distinct habitats: the upper river, the lower river, and the open sea.",
          },
          {
            id: "body1",
            title: "Bước 3: Lập câu mẫu Body 1 (Trứng ở thượng nguồn -> Cá con ở hạ nguồn)",
            instruction: "Dùng CHỦ ĐỘNG hiện tại đơn, nhớ ghi rõ '5-6 months', '3-8 cm', '4 years'.",
            placeholder: "The cycle begins when salmon eggs are laid...",
            hint: "The cycle begins when salmon eggs are laid amongst reeds and small stones in the slow-moving upper river, where they incubate for five to six months. Once they hatch into tiny 'fry' measuring only 3 to 8 centimetres, the young fish swim downstream to the fast-flowing lower river, remaining there for approximately four years.",
          },
          {
            id: "body2",
            title: "Bước 4: Lập câu mẫu Body 2 (Cá thiếu niên ra biển -> Cá trưởng thành quay về)",
            instruction: "Mô tả giai đoạn smolt (12-15 cm) ra biển 5 năm, lớn thành adult (70-76 cm) và quay về đẻ trứng.",
            placeholder: "At the next stage, the fish develop into 'smolt'...",
            hint: "At the next stage, the fish develop into 'smolt' (12 to 15 cm) and migrate out to the open sea. Over the following five years in the ocean, they grow significantly into adult salmon measuring 70 to 76 centimetres. Finally, mature adults swim back upstream to their original upper river spawning grounds to lay eggs, and the life cycle repeats anew.",
          },
        ],
        modelAnswer: `The diagram depicts the biological life cycle of a large fish species known as the salmon, detailing its growth across different aquatic habitats.

Overall, this is a continuous cyclical process lasting approximately nine to ten years, during which the salmon undergoes dramatic physical growth while migrating from freshwater rivers to the open sea and back again.

The cycle commences in the slow-moving upper river, where salmon eggs are laid amongst reeds and small stones. After incubating for around five to six months, the eggs hatch into tiny baby fish called 'fry', which measure just 3 to 8 centimetres in length. These fry then swim downstream to the fast-flowing lower river, where they live and feed for roughly four years.

Subsequently, having grown to between 12 and 15 centimetres, the young salmon—now termed 'smolt'—migrate out into the open sea. They spend approximately five years in the ocean, eventually reaching full adulthood at 70 to 76 centimetres long. In the final stage, mature adult salmon return upstream to the upper river to spawn, allowing the cycle to repeat itself anew.`,
      },
    ],
  },

  {
    id: "dynamic-chart",
    taskPart: "Task 1",
    badge: "Xu hướng",
    title: "Dynamic Chart (Line / Bar / Pie / Table)",
    shortTitle: "Dynamic Chart",
    subtitle: "Biểu đồ có sự thay đổi theo thời gian (2+ mốc năm)",
    summary:
      "Chìa khóa Band 7.0+ là chọn đúng thì quá khứ/tương lai, nhóm các đường có xu hướng giống nhau vào cùng đoạn Body, và kết hợp so sánh số liệu thay vì chỉ liệt kê từng năm.",
    isDualProcess: false,
    goldenTips: [
      "Luôn kiểm tra mốc năm để chia thì chuẩn: quá khứ đơn (2000–2020), hoặc cấu trúc dự đoán (is projected/expected to) nếu có năm tương lai.",
      "Overview gồm 2 điểm: (1) Xu hướng chung (tăng hay giảm), (2) Đối tượng dẫn đầu hoặc thay đổi mạnh nhất.",
      "Không tả rời rạc từng đường từ đầu đến cuối nếu có 4+ đường; hãy nhóm theo xu hướng (nhóm tăng mạnh vs nhóm ổn định/thấp) hoặc so sánh tại điểm đầu - điểm cuối - điểm giao nhau.",
      "Thay đổi cấu trúc câu liên tục: [S + V + Adv] xen kẽ [There was a + Adj + N + in S] và [S + saw/experienced a + Adj + N].",
    ],
    steps: [
      {
        step: "Bước 1: Introduction (1 câu)",
        vi: "Paraphrase tên biểu đồ, đơn vị (percentage/proportion of...), đối tượng và khoảng thời gian (from X to Y / between X and Y).",
        formula: "The line graph compares the percentage/amount of [X] across [countries/categories] over a [N]-year period from [start] to [end].",
      },
      {
        step: "Bước 2: Overview (2 câu)",
        vi: "Nêu xu hướng tổng thể của tất cả các đối tượng và chỉ ra ai cao nhất / tăng mạnh nhất.",
        formula: "Overall, all [categories] experienced an upward/downward trend over the period, with [A] consistently recording the highest figures / most dramatic growth.",
      },
      {
        step: "Bước 3: Body 1 (Nhóm tăng mạnh / Dẫn đầu)",
        vi: "Tả nhóm số liệu nổi bật nhất (xuất phát điểm -> bước ngoặt -> đích đến), có lồng phép so sánh chênh lệch.",
        formula: "In [start year], [A] stood at [val], before surging/climbing steadily to reach a peak of [val] in [end year].",
      },
      {
        step: "Bước 4: Body 2 (Nhóm còn lại & So sánh đối chiếu)",
        vi: "Tả nhóm tăng chậm, giảm hoặc dao động nhẹ; đối chiếu tỷ lệ với nhóm Body 1 ở cuối giai đoạn.",
        formula: "By contrast, [C] and [D] showed far more modest growth, rising gradually from [val] to roughly [val] by [end year].",
      },
    ],
    phraseBank: [
      {
        step: "Intro",
        phrase: "compares the proportion of... over a [N]-year period between X and Y",
        meaning: "So sánh tỷ lệ... trong giai đoạn N năm từ X đến Y",
        example: "The line graph compares the proportion of electricity generated from renewables in four countries between 2000 and 2025.",
      },
      {
        step: "Overview",
        phrase: "witnessed an upward trajectory, albeit at varying rates",
        meaning: "Chứng kiến xu hướng đi lên, dù với tốc độ khác nhau",
        example: "Overall, all four nations witnessed an upward trajectory, albeit at vastly different rates.",
      },
      {
        step: "Tăng mạnh",
        phrase: "surged dramatically / experienced a steep climb / rose more than [X]-fold",
        meaning: "Tăng vọt / leo dốc mạnh / tăng hơn X lần",
        example: "The UK's renewable share rose more than sixteen-fold, climbing from 3% to 49%.",
      },
      {
        step: "Tăng chậm / Ổn định",
        phrase: "remained relatively flat / edged up gradually / hovered around",
        meaning: "Gần như đi ngang / nhích nhẹ / dao động quanh mức",
        example: "Between 2000 and 2010, Japan's figure hovered around 9% to 10%.",
      },
      {
        step: "Cấu trúc đổi ngữ pháp",
        phrase: "[Country] saw a marked rise in [X], jumping from A to B.",
        meaning: "[Quốc gia] chứng kiến mức tăng rõ rệt ở [X], nhảy từ A lên B.",
        example: "Germany saw a marked rise in green power, jumping from 7% in 2000 to 54% in 2025.",
      },
      {
        step: "So sánh cuối kỳ",
        phrase: "outpaced / surpassed / roughly double that of",
        meaning: "Vượt xa / vượt mặt / xấp xỉ gấp đôi mức của...",
        example: "By 2025, Germany's share (54%) was more than double that of the USA (25%).",
      },
    ],
    exercises: [
      {
        id: "dynamic-chart",
        writingTypeLabel: "Dynamic Chart (Renewable Energy)",
        title: "Renewable Energy Share (2000–2025)",
        prompt:
          "The line graph below shows the percentage of total electricity generated from renewable energy in four countries between 2000 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
        diagramKey: "dynamic-chart",
        targetWords: 150,
        guidedSteps: [
          {
            id: "intro",
            title: "Bước 1: Viết Introduction",
            instruction: "Paraphrase 'percentage of total electricity generated from renewable energy' và khung thời gian 2000–2025.",
            placeholder: "The line graph illustrates the proportion of...",
            hint: "The line graph compares the proportion of total electricity produced from renewable sources across four nations—Germany, the UK, the USA, and Japan—between 2000 and 2025.",
          },
          {
            id: "overview",
            title: "Bước 2: Viết Overview",
            instruction: "Nêu xu hướng tăng chung ở cả 4 nước, trong đó Đức & Anh bứt phá mạnh nhất so với Mỹ & Nhật.",
            placeholder: "Overall, all four countries recorded an upward trend...",
            hint: "Overall, all four countries recorded an upward trend in renewable electricity generation over the 25-year period. Notably, Germany and the UK experienced rapid expansion to lead by 2025, whereas growth in the USA and Japan was far more moderate.",
          },
          {
            id: "body1",
            title: "Bước 3: Body 1 — Nhóm tăng tốc mạnh (Germany & UK)",
            instruction: "Tả điểm xuất phát thấp năm 2000 (7% và 3%), đà tăng tốc sau 2010 và đạt đỉnh 54% (Đức) & 49% (Anh) năm 2025.",
            placeholder: "In 2000, Germany and the UK started at relatively low levels...",
            hint: "In 2000, Germany and the UK started at relatively low levels, generating just 7% and 3% of their electricity from renewables respectively. Both countries accelerated sharply after 2010; Germany climbed steadily to overtake all peers and peak at 54% in 2025, while the UK saw an even steeper surge from 8% in 2010 to 49% by the end of the period.",
          },
          {
            id: "body2",
            title: "Bước 4: Body 2 — Nhóm tăng chậm (USA & Japan)",
            instruction: "Nêu sự ổn định giai đoạn 2000–2010 (~9–10%) và mức tăng khiêm tốn lên 25% & 24% năm 2025.",
            placeholder: "By contrast, the USA and Japan initially led...",
            hint: "By contrast, the USA and Japan initially generated slightly higher shares in 2000, at 9% and 10% respectively, and remained largely flat until 2010. Thereafter, both experienced modest, steady increases, reaching 25% for the USA and 24% for Japan in 2025—less than half of Germany's figure.",
          },
        ],
        modelAnswer: `The line graph compares the proportion of total electricity produced from renewable energy across four nations—Germany, the UK, the USA, and Japan—between 2000 and 2025.

Overall, all four countries recorded an upward trend over the 25-year period. Notably, Germany and the UK experienced dramatic expansion to dominate renewable usage by 2025, whereas growth in the USA and Japan was considerably more modest.

In 2000, Germany and the UK began with the lowest shares, at 7% and just 3% respectively. Following gradual gains in the first decade, both nations accelerated sharply after 2010. Germany's share climbed from 18% in 2010 to 44% in 2020 before peaking at 54% in 2025. Similarly, the UK surged more than six-fold from 8% in 2010 to finish close behind at 49%.

Conversely, Japan (10%) and the USA (9%) led the group in 2000, yet their figures hovered around 9% to 11% through 2010. From 2015 onwards, both countries saw steady but moderate growth, ending the period at 25% for the USA and 24% for Japan—roughly half the proportions achieved by the two European leaders.`,
      },
    ],
  },

  {
    id: "static-chart",
    taskPart: "Task 1",
    badge: "So sánh tĩnh",
    title: "Static Chart (1 Point in Time)",
    shortTitle: "Static Chart",
    subtitle: "Biểu đồ so sánh tại 1 thời điểm duy nhất (không có xu hướng)",
    summary:
      "Dạng Static KHÔNG được dùng từ tăng/giảm (increase/decrease). Toàn bộ điểm số nằm ở từ vựng so sánh thứ hạng, tỷ lệ gấp đôi/một nửa và cấu trúc đối lập giữa các đối tượng.",
    isDualProcess: false,
    goldenTips: [
      "TUYỆT ĐỐI không dùng 'increase/decrease/fluctuate' vì biểu đồ chỉ có 1 mốc thời gian.",
      "Overview chỉ ra: (1) Hạng mục lớn nhất & nhỏ nhất, (2) Sự chênh lệch nổi bật nhất giữa hai nhóm/quốc gia.",
      "Dùng phân số & số nhân để ăn điểm Lexical Resource: roughly a third (34%), just over a quarter (26%), nearly triple (17% vs 6%).",
      "Chia Body thông minh theo 2 nhóm: Body 1 (Các hạng mục lớn nhất) & Body 2 (Các hạng mục nhỏ hơn / khác biệt lớn nhất).",
    ],
    steps: [
      {
        step: "Bước 1: Introduction (1 câu)",
        vi: "Paraphrase đối tượng, cách phân bổ (breakdown / distribution of...), đơn vị (%) và năm cố định.",
        formula: "The bar chart compares the breakdown of [category] between [Group A] and [Group B] in [Year].",
      },
      {
        step: "Bước 2: Overview (2 câu)",
        vi: "Tóm tắt hạng mục chiếm tỷ trọng cao nhất ở mỗi bên và điểm trái ngược rõ nhất.",
        formula: "Overall, [Top Category] accounted for the largest share in [Group A], while [Group B] spent most on [Top B]. In contrast, [Smallest] represented the smallest proportion.",
      },
      {
        step: "Bước 3: Body 1 (Nhóm chi tiêu lớn)",
        vi: "So sánh trực tiếp các mục đứng đầu bằng so sánh hơn/nhất, 'compared with', 'whereas'.",
        formula: "[A] allocated [X%] to [Category 1], exceeding [B]'s figure by [diff] percentage points.",
      },
      {
        step: "Bước 4: Body 2 (Nhóm còn lại & Chênh lệch đáng chú ý)",
        vi: "So sánh các mục trung bình và mục nhỏ nhất bằng số nhân (nearly three times higher) hoặc tỷ lệ.",
        formula: "In terms of [Category], [B] spent nearly [X] times as much as [A] ([val B] versus [val A]).",
      },
    ],
    phraseBank: [
      {
        step: "Intro",
        phrase: "illustrates the percentage breakdown of... across [X] categories",
        meaning: "Minh họa cơ cấu phần trăm của... qua X hạng mục",
        example: "The bar chart illustrates the percentage breakdown of household spending in the UK and Japan in 2024.",
      },
      {
        step: "Overview",
        phrase: "constituted the largest expenditure / while the opposite was true for...",
        meaning: "Chiếm khoản chi lớn nhất / trong khi điều ngược lại đúng với...",
        example: "Overall, housing constituted the largest expenditure in the UK, whereas food topped Japanese budgets.",
      },
      {
        step: "Chiếm tỷ trọng",
        phrase: "accounted for / made up / represented [X%] of total spending",
        meaning: "Chiếm [X%] trong tổng chi tiêu",
        example: "Housing accounted for roughly a third (34%) of UK household budgets.",
      },
      {
        step: "Số nhân & Phân số",
        phrase: "just over a quarter / roughly a fifth / nearly three times higher than",
        meaning: "Hơn một phần tư / khoảng một phần năm / cao gấp gần ba lần",
        example: "Japanese households spent 17% on healthcare, nearly three times higher than the UK's 6%.",
      },
      {
        step: "Đối chiếu",
        phrase: "outspent [B] on [X] / compared with / by a margin of [X] percentage points",
        meaning: "Chi nhiều hơn B cho X / so với / chênh lệch X điểm phần trăm",
        example: "UK residents outspent Japanese households on housing by a margin of 10 percentage points.",
      },
    ],
    exercises: [
      {
        id: "static-chart",
        writingTypeLabel: "Static Chart (Household Expenditure)",
        title: "Household Expenditure: UK vs. Japan (2024)",
        prompt:
          "The bar chart below compares the average household expenditure across five categories in the United Kingdom and Japan in 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
        diagramKey: "static-chart",
        targetWords: 150,
        guidedSteps: [
          {
            id: "intro",
            title: "Bước 1: Viết Introduction",
            instruction: "Paraphrase 'average household expenditure' thành 'how households allocated their budgets' hoặc 'breakdown of household spending'.",
            placeholder: "The bar chart compares the distribution of...",
            hint: "The bar chart compares the percentage breakdown of average household expenditure across five categories in the UK and Japan in 2024.",
          },
          {
            id: "overview",
            title: "Bước 2: Viết Overview",
            instruction: "Chỉ ra mục lớn nhất ở UK (Housing 34%) và Nhật (Food 26%), cùng mục chênh lệch mạnh (Healthcare).",
            placeholder: "Overall, British households spent the largest share on...",
            hint: "Overall, British households allocated the largest proportion of their budget to housing, whereas food and drink topped Japanese spending. Healthcare represented the lowest expense in the UK, while transport took the smallest share in Japan.",
          },
          {
            id: "body1",
            title: "Bước 3: Body 1 (Housing, Food & Leisure)",
            instruction: "So sánh 3 mục chiếm tỷ trọng cao nhất ở 2 nước, lồng ghép phân số ('roughly a third', 'just over a quarter').",
            placeholder: "Looking at the major categories, housing accounted for...",
            hint: "Looking at the major categories, housing accounted for roughly a third (34%) of UK expenditure, which was 10 percentage points higher than in Japan (24%). Similarly, UK households spent noticeably more on leisure and other items (26% versus 19%). By contrast, Japanese families devoted just over a quarter (26%) of their budget to food and drink, significantly exceeding the UK's 16%.",
          },
          {
            id: "body2",
            title: "Bước 4: Body 2 (Transport & Healthcare)",
            instruction: "So sánh Transport (18% vs 14%) và nhấn mạnh Healthcare ở Nhật (17%) cao gần gấp 3 lần UK (6%).",
            placeholder: "Regarding the remaining two categories...",
            hint: "Regarding the remaining two categories, transport took a moderately larger share in the UK at 18%, compared with 14% in Japan. The sharpest contrast appeared in healthcare: Japanese households spent 17% on medical care, nearly three times the proportion recorded in the UK (just 6%).",
          },
        ],
        modelAnswer: `The bar chart compares the percentage breakdown of average household expenditure across five categories in the United Kingdom and Japan in 2024.

Overall, housing constituted the largest financial burden for UK households, whereas food and drink claimed the biggest share of Japanese budgets. Notably, while healthcare was the smallest expense in the UK, transport accounted for the lowest proportion in Japan.

Looking at the largest spending areas, housing made up just over a third (34%) of British household budgets, exceeding Japan's figure (24%) by 10 percentage points. UK residents also outspent their Japanese counterparts on leisure and other items, at 26% compared with 19%. Conversely, Japanese households devoted 26% of their expenditure to food and drink, notably higher than the 16% recorded in the UK.

In the remaining categories, transport accounted for 18% of UK spending versus 14% in Japan. However, the most striking disparity emerged in healthcare, on which Japanese households spent 17%—nearly three times as much as British households at just 6%.`,
      },
    ],
  },

  {
    id: "map",
    taskPart: "Task 1",
    badge: "Không gian",
    title: "Map (Before & After)",
    shortTitle: "Map",
    subtitle: "So sánh sự biến đổi không gian của 1 khu vực qua 2 mốc thời gian",
    summary:
      "Dạng Map kiểm tra từ vựng phương hướng (North/South/East/West), giới từ vị trí và động từ mô tả sự phá bỏ - thay thế - mở rộng - giữ nguyên.",
    isDualProcess: false,
    goldenTips: [
      "Luôn nhìn la bàn (N/S/E/W) trước khi viết. Chia bố cục theo phương hướng (Bắc vs Nam, hoặc Đông vs Tây) để không bỏ sót chi tiết.",
      "Phân biệt 2 thì chính: Past-Past (1995 vs 2010 -> dùng Quá khứ đơn) và Past-Today (1995 vs Today -> dùng Hiện tại hoàn thành BỊ ĐỘNG 'has been replaced' hoặc Quá khứ/Hiện tại đơn).",
      "Overview luôn trả lời: Khu vực đó nhìn chung trở nên hiện đại/đô thị hóa hơn hay xanh hơn? Thay đổi lớn nhất là gì?",
      "Dùng chính xác động từ thay đổi: demolish/knock down (phá bỏ công trình), clear/cut down (chặt cây), convert into (chuyển đổi công năng), expand (mở rộng).",
    ],
    steps: [
      {
        step: "Bước 1: Introduction (1 câu)",
        vi: "Nêu rõ 2 bản đồ minh họa sự phát triển/biến đổi của địa điểm X giữa 2 mốc thời gian.",
        formula: "The two maps illustrate the major changes that have taken place in [Place] between [Year 1] and the present day.",
      },
      {
        step: "Bước 2: Overview (2 câu)",
        vi: "Khái quát xu hướng chuyển dịch (ví dụ: từ làng quê nông nghiệp/công nghiệp cũ sang khu dân cư & thương mại hiện đại), nhắc hạ tầng giao thông.",
        formula: "Overall, [Place] has undergone substantial urbanisation, transforming from a rural/quiet village into a modern residential and commercial hub, while [feature] remained unchanged.",
      },
      {
        step: "Bước 3: Body 1 (Khu vực phía Bắc & Trục đường chính)",
        vi: "Mô tả toàn bộ thay đổi ở phía Bắc con đường/sông (Tây Bắc & Đông Bắc) cùng những nâng cấp về đường xá.",
        formula: "In the northern section, the [old feature] in the northwest was cleared/demolished to make way for [new feature].",
      },
      {
        step: "Bước 4: Body 2 (Khu vực phía Nam & Ven sông/biển)",
        vi: "Mô tả khu phía Nam (Tây Nam, Đông Nam, công trình mở rộng và khu vực ven sông), nhớ nêu rõ điểm giữ nguyên nếu có.",
        formula: "To the south of the main road, [X] has been converted into [Y], whereas [Z] was expanded while keeping its original location.",
      },
    ],
    phraseBank: [
      {
        step: "Intro",
        phrase: "illustrate the transformation of [Place] from [Year] to the present day",
        meaning: "Minh họa sự biến đổi của [Địa điểm] từ [Năm] đến ngày nay",
        example: "The maps illustrate the transformation of Greenfield Village from 1995 to the present day.",
      },
      {
        step: "Overview",
        phrase: "undergone extensive redevelopment / shifted from a rural settlement to...",
        meaning: "Trải qua tái quy hoạch sâu rộng / chuyển từ khu nông thôn sang...",
        example: "Overall, Greenfield Village has undergone extensive redevelopment, shifting from a quiet rural community to a modern residential hub.",
      },
      {
        step: "Vị trí",
        phrase: "in the north-western corner / directly opposite / along the southern bank",
        meaning: "Ở góc tây bắc / đối diện trực tiếp / dọc bờ nam",
        example: "In the north-western corner, the former farmland has been replaced by a housing estate.",
      },
      {
        step: "Phá bỏ & Thay thế",
        phrase: "was demolished to make way for / gave way to / was replaced by",
        meaning: "Bị phá bỏ để nhường chỗ cho / được thay thế bởi",
        example: "The old factory in the southeast was demolished to make way for a modern shopping mall.",
      },
      {
        step: "Chuyển đổi & Mở rộng",
        phrase: "was converted into / was expanded / was widened with a new roundabout",
        meaning: "Được chuyển đổi thành / được mở rộng / được mở rộng mặt đường kèm vòng xuyến",
        example: "The main road running east–west was widened and now features a central roundabout.",
      },
      {
        step: "Giữ nguyên",
        phrase: "remained untouched / stayed in its original position",
        meaning: "Vẫn giữ nguyên trạng / vẫn nằm tại vị trí ban đầu",
        example: "Green River along the southern boundary remained untouched throughout the period.",
      },
    ],
    exercises: [
      {
        id: "map",
        writingTypeLabel: "Map (Greenfield Village)",
        title: "Greenfield Village: 1995 vs. Today",
        prompt:
          "The maps below show the changes in Greenfield Village between 1995 and the present day. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
        diagramKey: "map",
        targetWords: 150,
        guidedSteps: [
          {
            id: "intro",
            title: "Bước 1: Viết Introduction",
            instruction: "Paraphrase 'show the changes in Greenfield Village between 1995 and the present day'.",
            placeholder: "The two maps illustrate how Greenfield Village has changed...",
            hint: "The two maps illustrate the major physical transformations that have occurred in Greenfield Village between 1995 and the present day.",
          },
          {
            id: "overview",
            title: "Bước 2: Viết Overview",
            instruction: "Nêu xu hướng đô thị hóa (mất đất nông nghiệp & rừng cây, thêm nhà ở, thương mại, giải trí), chỉ giữ lại dòng sông.",
            placeholder: "Overall, the village has undergone rapid urbanisation...",
            hint: "Overall, the village has undergone extensive urbanisation, shifting from a rural settlement with farmland and forest to a modern residential and commercial area. Only the river in the south has remained completely unchanged.",
          },
          {
            id: "body1",
            title: "Bước 3: Body 1 (Phía Bắc & Tuyến đường chính)",
            instruction: "Tả Tây Bắc (Farmland -> Housing Estate), Đông Bắc (Forest Park -> Sports Centre) và Main Road (mở rộng + roundabout).",
            placeholder: "In the northern half of the village...",
            hint: "In the northern half of the village, the farmland in the northwest has been cleared to make way for a new housing estate. Across to the northeast, the former forest park was cut down and replaced by a modern sports centre. Meanwhile, the main east–west road dividing the village has been widened and fitted with a central roundabout.",
          },
          {
            id: "body2",
            title: "Bước 4: Body 2 (Phía Nam & Bờ sông)",
            instruction: "Tả Tây Nam (Cottages -> Apartment Blocks, School -> Expanded School) và Đông Nam (Old Factory -> Shopping Mall, Fishing Port -> Yacht Marina).",
            placeholder: "South of the main road, residential and commercial...",
            hint: "South of the main road, the row of cottages in the southwest has been knocked down and redeveloped into apartment blocks, while the adjacent school has been expanded at its original site. In the southeast, the old factory gave way to a shopping mall, and the fishing port on Green River was converted into a yacht marina.",
          },
        ],
        modelAnswer: `The two maps illustrate the major physical transformations that have taken place in Greenfield Village between 1995 and the present day.

Overall, the village has undergone extensive urbanisation, evolving from a quiet rural settlement with farmland, cottages, and woodland into a modern residential and commercial hub. Despite widespread redevelopment, Green River along the southern edge has remained unchanged.

In the northern part of the village, the expansive farmland in the northwest has been built over to form a new housing estate. Similarly, the forest park in the northeast was cleared to construct a sports centre. Running horizontally across the centre, the main road has been widened and upgraded with a roundabout at its midpoint.

To the south of the main road, the original cottages in the southwest have been replaced by multi-storey apartment blocks, while the neighbouring school has been significantly expanded in the same location. Further east, the old factory was demolished to make way for a shopping mall, and the riverside fishing port has been converted into a yacht marina.`,
      },
    ],
  },
];
