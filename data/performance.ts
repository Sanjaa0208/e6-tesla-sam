import { img } from "@/lib/assets";
import type { Product } from "@/lib/types";
import {
  AWD,
  BLIND_SPOT,
  DISCLAIMER,
  FN_FSD,
  FN_PRICE,
  FN_RANGE_15MIN,
  FN_SOLD_SEPARATELY,
  FRONT_CAMERAS,
  MIRRORS,
  POWER_ANYWHERE,
  W4,
  W8,
  fsd,
  powerShare,
} from "./shared";

export const modelYPerformance: Product = {
  slug: "performance",
  name: "Model Y Performance",
  hero: {
    title: "Model Y Performance",
    image: img("Model-Y-Performance-Hero-Desktop-NA.jpg"),
    tone: "dark",
    badge: "Жилийн 3.99% хүү (APR) боломжтой",
  },
  sections: [
    {
      tone: "dark",
      parts: [
        { type: "intro", title: "Model Y Performance-тай танилцаарай" },
        {
          type: "stats",
          items: [
            { value: "306", unit: "миль", label: "Явах зай (EPA тооцоо)" },
            { value: "3.3", unit: "сек", label: "0-ээс 60 mph хүртэл[^2]" },
            { value: "155", unit: "mph", label: "Дээд хурд" },
          ],
        },
      ],
    },
    {
      parts: [
        {
          type: "intro",
          title: "Адреналиний дээд түвшин",
          lead: "Model Y Performance таны жолоодлогын хэв маяг, хурд, замын нөхцөлд зохицон, явалтыг зөөлөн байлгаж, зүрхийг тань хөдөлгөнө.",
        },
        {
          type: "cols",
          items: [
            {
              image: { src: img("Model-Y-Performance-Performance-Desktop-NA.jpg"), alt: "Илүү сайн гүйцэтгэл" },
              title: "Илүү сайн гүйцэтгэл",
              text: "Хурдтай явахдаа хяналтаа алдахгүй. Машины хүрээний загвар болон дугуйны байрлал нь огцом эргэлт, урт нумд Model Y Performance-ийг мэдрэг байлгадаг.",
            },
            {
              image: { src: img("Model-Y-Performance-Energy-Desktop.png"), alt: "Илүү их энерги" },
              title: "Илүү их энерги",
              text: "Шинэчилсэн батерейны эсүүд нэг цэнэглэлтээр илүү хол явуулна. Тэд илүү их энерги хадгалдаг тул явах зайг 306 миль (EPA тооцоо) хүртэл нэмэгдүүлнэ.",
            },
            {
              image: { src: img("Model-Y-Performance-Suspension-Desktop.png"), alt: "Дасан зохицох явах эд анги" },
              title: "Дасан зохицох явах эд анги",
              text: "Зам болон жолоодлогын байдлаас хамаарч өөрчлөгддөг явах эд ангийн ачаар өндөр хурдтай үед болон ухарч товойсон замд ч машин тогтвортой байна.",
            },
          ],
        },
      ],
    },
    {
      tone: "soft",
      parts: [
        {
          type: "intro",
          title: "Боловсронгуй гүйцэтгэл",
          lead: "Өдөр тутмын жолоодлого болон задгай замд адилхан сайн гүйцэтгэл үзүүлэхээр бүтээсэн.",
        },
        {
          type: "cols",
          layout: "two",
          items: [
            {
              title: "Жинхэнэ хяналт",
              text: "Бараг ямар ч нөхцөл, орчинд жолоодоорой — обуд, дугуй, тоормосны калипер нь хамгийн мэдрэг байхаар бүтээгдсэн тул жолооны хяналт илүү нарийн болно.",
            },
            {
              title: "Маш сайн аэродинамик",
              text: "Илүү аэродинамик урд хойд бампер болон шинэ нүүрстөрөгчийн спойлероор илүү хол, илүү хурдан явна. Мөн хойд спойлерын уртыг нэмсэн нь агаарын эсэргүүцлийг багасгаж, өндөр хурдтай үед замтай нягт зууралдсан мэдрэмж өгнө.",
            },
          ],
        },
      ],
    },
    {
      parts: [
        {
          type: "intro",
          title: "Гар урлалын салон",
          lead: "Model Y Performance-ийн салоны материалыг гараар урласан тул гадаргуу, суудал бүр тухтай.",
        },
        {
          type: "cols",
          items: [
            {
              title: "Чанартай тав тух",
              text: "Салоныг дээд зэргийн материал болон vegan арьсаар чимж, хаалга ба тоолуурын самбарт нүүрстөрөгчийн эслэгэн оруулга хийсэн. Дуу шингээх материал болон дуу тусгаарлагч шил нь замын чимээг таслан, салоныг нам гүм байлгаж, тань амрах боломж олгоно.",
            },
            {
              title: "Гүйцэтгэлд бэлэн",
              text: "Эхний эгнээнд халаалттай, салхивчтай спорт суудал. Өнцөг эргэхэд тогтоох өргөтгөсөн хажуугийн дэмжлэгтэй. Цахилгаанаар сунгадаг гуяны түшлэг нь эхний эгнээний зорчигчдод нэмэлт тав тух өгнө. Хоёр дахь эгнээний суудал нүхэн хээтэй, халаалттай, налуулах боломжтой.",
            },
            {
              title: "Нэг товшилтын зайд",
              text: "Сайжруулсан 16 инчийн төвийн мэдрэгч дэлгэц нь өндөр нягтралтай дүрс, маш хурдан хариу үйлдэлтэй, хүрээ бараг үгүй загвартай. Хоёр дахь эгнээний 8 инчийн дэлгэцээр зорчигчид өөрсдийн тохиргоог хялбар удирдана.",
            },
          ],
        },
      ],
    },
    {
      tone: "soft",
      parts: [
        {
          type: "intro",
          title: "Full Self-Driving (Supervised) таныг гэрт тань хүргэнэ",
          lead: "Бүх хүчээ дайчлаарай. Өдрийн төгсгөлд Full Self-Driving (Supervised)-г идэвхжүүлбэл Model Y таныг гэрт тань хүргэж өгнө. Full Self-Driving (Supervised) нь илүү олон боломж нээнэ. Tesla машин бүр саад хэт ойртоход Automatic Emergency Braking, эгнээнээсээ гарахаас сэргийлэх Lane Departure Avoidance зэрэг идэвхтэй аюулгүйн боломжтой. Боломжууд нь орон нутгийн засгийн газрын зөвшөөрлөөс хамаарна.",
        },
        { type: "cols", items: [fsd(3), FRONT_CAMERAS, BLIND_SPOT, POWER_ANYWHERE, powerShare(4)] },
      ],
    },
    {
      parts: [
        {
          type: "specs",
          title: "Model Y Performance-ийн үзүүлэлтүүд",
          variants: [
            {
              key: "perf",
              image: {
                src: img("Model-Y-Performance-Specs-Desktop-US-Imperial.png"),
                alt: "Model Y Performance-ийн үзүүлэлт",
              },
              groups: [
                {
                  title: "Хөтлөгч · Бүх дугуй хөтлөгч",
                  rows: [
                    ["Явах зай (EPA тооцоо)", "306 миль"],
                    ["Хурдатгал[^2]", "3.3 сек (0-60 mph)"],
                    ["Хөтлөгч", AWD],
                  ],
                },
                {
                  title: "Хэмжээ",
                  rows: [
                    ["Жин (хоосон)", "4,466 фунт"],
                    ["Ачааны багтаамж", "76 куб фут"],
                    ["Обуд", '21"'],
                    ["Суудал", "5 суудал"],
                    ["Дэлгэц", '16" төвийн мэдрэгч дэлгэц\n8" хойд мэдрэгч дэлгэц'],
                    ["Замын зай (клиренс)", '6"'],
                    ["Нийт өргөн", MIRRORS],
                    ["Нийт өндөр", '63.4"'],
                    ["Нийт урт", '188.8"'],
                  ],
                },
                {
                  title: "Цэнэглэлт",
                  rows: [
                    ["Supercharging дээд хүч / төлбөрийн төрөл", "250 kW хүртэл; ашигласнаар төлнө"],
                    ["Цэнэглэх хурд[^5]", "15 минутад 144 миль хүртэл нэмнэ"],
                  ],
                },
                {
                  title: "Баталгаа",
                  rows: [
                    ["Машины үндсэн баталгаа", W4],
                    ["Батерей ба хөтлөгч хэсэг", W8],
                  ],
                },
              ],
            },
          ],
          footnotes: [
            { n: 1, text: FN_PRICE },
            { n: 2, text: "Rollout хасагдсан." },
            { n: 3, text: FN_FSD },
            { n: 4, text: FN_SOLD_SEPARATELY },
            { n: 5, text: FN_RANGE_15MIN },
          ],
          disclaimer: DISCLAIMER,
        },
      ],
    },
  ],
  end: {
    title: "Model Y Performance",
    image: { src: img("Model-Y-Performance-End-Desktop.png"), alt: "Model Y Performance" },
  },
};
